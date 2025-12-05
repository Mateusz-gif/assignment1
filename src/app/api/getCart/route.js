export async function GET(req, res) {
  console.log("in getCart api");

  const { MongoClient } = require("mongodb");

 const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  const db = client.db(dbName);

  const collection = db.collection("shopping_cart");

  const items = await collection.find({
    username: "kietrysmati@gmail.com"
  }).toArray();

  return Response.json(items);
}
