const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function run() {
    await client.connect();

    const db = client.db("studentDB");
    const collection = db.collection("students");

    await collection.insertOne({
        name: "Krithika",
        age: 20,
        department:"ECE"
    });

    console.log("Connected to MongoDB");
    console.log("Student inserted successfully");

    await client.close();
}

run();