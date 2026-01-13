import mongoose from "mongoose";
import { buildMongoQuery } from "../engine/queryEngine.js";
import { validateDSL } from "../engine/validator.js";

export async function executeQuery(req, res) {
  try {
    const dsl = req.body;
    
    // Validate input
    if (!dsl.collection) {
      return res.status(400).json({ error: "Collection is required" });
    }
    
    validateDSL(dsl);

    const query = buildMongoQuery(dsl);
    const collection = mongoose.connection.db.collection(dsl.collection);

    // Set default pagination
    const page = dsl.page || 1;
    const limit = Math.min(dsl.limit || 10, 1000); // Cap at 1000

    // SIMPLE FIND
    if (!dsl.groupBy) {
      const count = await collection.countDocuments(query);
      const data = await collection
        .find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .toArray();

      return res.json({ 
        data,
        pagination: {
          page,
          limit,
          total: count,
          pages: Math.ceil(count / limit)
        }
      });
    }

    // AGGREGATION
    const pipeline = [{ $match: query }];

    if (dsl.groupBy) {
      pipeline.push({
        $group: {
          _id: `$${dsl.groupBy}`,
          count: { $sum: 1 }
        }
      });
      pipeline.push({ $sort: { count: -1 } });
    }

    const data = await collection.aggregate(pipeline).toArray();
    res.json({ 
      data,
      message: `Found ${data.length} results` 
    });

  } catch (err) {
    console.error("Query error:", err);
    res.status(err.statusCode || 400).json({ 
      error: err.message,
      type: err.name
    });
  }
}
