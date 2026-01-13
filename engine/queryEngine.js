import OPERATORS from "./operators.js";

export function buildMongoQuery(dsl) {
  const query = {};

  dsl.where?.forEach(({ field, op, value }) => {
    // Skip empty values
    if (!value && value !== 0) return;
    
    if (op === "contains") {
      query[field] = new RegExp(String(value), "i");
    } else {
      // Handle type conversion for numeric comparisons
      const numValue = !isNaN(value) ? Number(value) : value;
      query[field] = { [OPERATORS[op]]: numValue };
    }
  });

  if (dsl.date) {
    query[dsl.date.field] = {
      ...(dsl.date.from && { $gte: new Date(dsl.date.from) }),
      ...(dsl.date.to && { $lte: new Date(dsl.date.to) })
    };
  }

  return query;
}
