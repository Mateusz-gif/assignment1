export async function GET(req, res) {

  console.log("in the checkout api page");

  const { searchParams } = new URL(req.url);

  const username = searchParams.get("username");
  const total = searchParams.get("total");

  console.log("Checkout user:", username);
  console.log("Order total:", total);

  const { MongoClient } = require("mongodb");

  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  console.log("Connected to MongoDB for checkout");

  const db = client.db(dbName);

  const cartCollection = db.collection("shopping_cart");
  const orderCollection = db.collection("Orders");

  // Get all cart items for this user
  const cartItems = await cartCollection.find({
    username: username
  }).toArray();

  console.log("Cart items:", cartItems);

  // Create order document
  const orderDoc = {
    username: username,
    items: cartItems,
    total: total,
    time: new Date()
  };

  // Insert into Orders collection
  await orderCollection.insertOne(orderDoc);
  console.log("Order inserted!");

  // Clear user's cart
  await cartCollection.deleteMany({ username: username });
  console.log("Cart cleared!");

  return Response.json({ data: "order_placed" });
}
