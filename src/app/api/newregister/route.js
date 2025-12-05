export async function GET(req, res) {

  console.log("in the api page");

  // get the values
  const { searchParams } = new URL(req.url);

  const firstname = searchParams.get('firstname');
  const surname = searchParams.get('surname');
  const email = searchParams.get('email');
  const pass = searchParams.get('pass');
  const pass2 = searchParams.get('pass2');

  console.log(firstname);
  console.log(surname);
  console.log(email);
  console.log(pass);
  console.log(pass2);

  // Bcrypt
  const bcrypt = require('bcrypt');
  const saltRounds = 10;

  // hash the password
  const hash = bcrypt.hashSync(pass, saltRounds);
  console.log("Generated hash:", hash);

  // database call
  const { MongoClient } = require('mongodb');
  const url = 'mongodb+srv://kietrysmati:MatiMaker15@cluster0.59d2sav.mongodb.net/?appName=Cluster0';

  const client = new MongoClient(url);
  const dbName = 'app';

  await client.connect();
  console.log('Connected successfully to server');

  const db = client.db(dbName);
  const collection = db.collection('User');

  const insertResult = await collection.insertOne({
    firstname: firstname,
    surname: surname,
    username: email,
    pass: hash,            
    role: "customer"       
  });

  console.log("Inserted user:", insertResult.insertedId);

  return Response.json({ data: "registered" });
}
