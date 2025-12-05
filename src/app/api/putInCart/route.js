export async function GET(req, res) {
  console.log("In putInCart API page");

  // Get values from URL
  const { searchParams } = new URL(req.url);
  const pname = searchParams.get("pname");
  const price = Number(searchParams.get("price"));
  const username = searchParams.get("username");

  console.log("Adding to cart:", pname, price, username);

  // Connect to MongoDB
  const { MongoClient } = require("mongodb");

  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';

  const client = new MongoClient(url);
  const dbName = "app";

  await client.connect();
  console.log("Connected successfully to MongoDB");

  const db = client.db(dbName);
  const collection = db.collection("shopping_cart");

  // Insert one item 
  const insertResult = await collection.insertOne({
    pname: pname,
    price: price,
    username: username,
  });

  console.log("Inserted cart entry:", insertResult.insertedId);

  return Response.json({ data: "inserted" });
}
