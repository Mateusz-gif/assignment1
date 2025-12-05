export async function GET(req, res) {

  console.log("in deleteFromCart api page");

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  console.log(id);

  const { MongoClient, ObjectId } = require('mongodb');

  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';

  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  const db = client.db(dbName);

  const collection = db.collection("shopping_cart");

  await collection.deleteOne({ _id: new ObjectId(id) });

  return Response.json({ data: "deleted" });
}
