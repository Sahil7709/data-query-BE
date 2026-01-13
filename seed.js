import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";

await connectDB();

async function seedData() {
  try {
    // Wait for connection to be ready
    if (mongoose.connection.readyState !== 1) {
      console.log("Waiting for database connection...");
      await new Promise(resolve => {
        mongoose.connection.on('connected', resolve);
      });
    }
    
    const db = mongoose.connection.db;
    
    // Sample invoice data
    const invoices = [
      {
        invoiceId: "INV-001",
        clientName: "Acme Corporation",
        amount: 5000,
        status: "paid",
        date: new Date("2024-01-10"),
        dueDate: new Date("2024-02-10"),
        items: 5,
        description: "Software Development Services"
      },
      {
        invoiceId: "INV-002",
        clientName: "Tech Solutions Ltd",
        amount: 8500,
        status: "pending",
        date: new Date("2024-01-12"),
        dueDate: new Date("2024-02-12"),
        items: 3,
        description: "Consulting and Strategy"
      },
      {
        invoiceId: "INV-003",
        clientName: "Global Ventures Inc",
        amount: 3200,
        status: "unpaid",
        date: new Date("2024-01-08"),
        dueDate: new Date("2024-01-31"),
        items: 7,
        description: "UI/UX Design Services"
      },
      {
        invoiceId: "INV-004",
        clientName: "Digital Innovations",
        amount: 12000,
        status: "paid",
        date: new Date("2024-01-05"),
        dueDate: new Date("2024-02-05"),
        items: 10,
        description: "Full Stack Development"
      },
      {
        invoiceId: "INV-005",
        clientName: "StartUp Hub",
        amount: 4500,
        status: "pending",
        date: new Date("2024-01-13"),
        dueDate: new Date("2024-02-13"),
        items: 4,
        description: "Mobile App Development"
      },
      {
        invoiceId: "INV-006",
        clientName: "Enterprise Solutions",
        amount: 15000,
        status: "paid",
        date: new Date("2024-01-01"),
        dueDate: new Date("2024-02-01"),
        items: 8,
        description: "Cloud Infrastructure Setup"
      },
      {
        invoiceId: "INV-007",
        clientName: "Creative Studios",
        amount: 6800,
        status: "unpaid",
        date: new Date("2024-01-06"),
        dueDate: new Date("2024-01-30"),
        items: 6,
        description: "Brand Development"
      },
      {
        invoiceId: "INV-008",
        clientName: "Finance Plus",
        amount: 9200,
        status: "pending",
        date: new Date("2024-01-11"),
        dueDate: new Date("2024-02-11"),
        items: 5,
        description: "Financial Analytics Tools"
      }
    ];

    // Insert invoices
    const collection = db.collection("invoices");
    
    // Clear existing data
    await collection.deleteMany({});
    
    const result = await collection.insertMany(invoices);
    
    console.log(`✅ Successfully inserted ${result.insertedIds.length} invoices`);
    console.log("📊 Sample data loaded into 'invoices' collection");
    
    // Show inserted data
    const count = await collection.countDocuments({});
    console.log(`📈 Total documents in invoices collection: ${count}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
}

seedData();
