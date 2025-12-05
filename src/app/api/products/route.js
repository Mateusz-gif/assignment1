export async function GET() {
  const { MongoClient } = require("mongodb");
  
  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection("Products");

  const products = await collection.find({}).toArray();

  return Response.json(products);
}
