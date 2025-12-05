export async function GET(req, res) {

  console.log("in the api page");

  // Get values
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const pass = searchParams.get("pass");

  console.log(email);
  console.log(pass);

  const { MongoClient } = require("mongodb");
  const bcrypt = require("bcrypt");  

  const url = "mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0";
  const client = new MongoClient(url);

  const dbName = "app";

  await client.connect();
  console.log("Connected successfully to server");

  const db = client.db(dbName);
  const collection = db.collection("User");

  // Get the user by email only
  const findResult = await collection.find({ username: email }).toArray();

  console.log("Found documents =>", findResult);

  if (findResult.length === 0) {
    console.log("No such user");
    return Response.json({ data: "false" });
  }

  //Compare typed password vs stored hash
  const storedHash = findResult[0].pass;
  const hashResult = bcrypt.compareSync(pass, storedHash);

  console.log("checking " + storedHash);
  console.log("Hash Comparison Result: " + hashResult);

  if (hashResult === true) {
    console.log("login valid");

    return Response.json({
      data: "true",
      role: findResult[0].role || "customer"
    });
  }

  console.log("login invalid");
  return Response.json({ data: "false" });
}
