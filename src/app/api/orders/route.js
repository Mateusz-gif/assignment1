export async function GET(req, res) {
  console.log("Manager fetching all orders...");

  const { MongoClient } = require("mongodb");

  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  console.log("Connected to MongoDB");

  const db = client.db(dbName);
  const collection = db.collection("Orders");

  const orders = await collection.find({}).toArray();

  return Response.json(orders);
}
