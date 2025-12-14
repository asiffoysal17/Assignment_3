require("dotenv").config(); // Load .env
const express = require("express");
const { MongoClient, ServerApiVersion } = require("mongodb");

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.zjg0vcg.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority`;

// Create the MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect to the cluster
    await client.connect();
    console.log(" Connected to MongoDB Atlas!");

    // Start your coding from here;
    const database = client.db(process.env.DB_NAME);
    const users = database.collection("users");
    const studentsCollection = client
      .db("school")
      .collection("studentsCollection");

    app.post("/asif", async (req, res) => {
      const data = req.body;
      const result = await studentsCollection.insertOne(data);
      if (result.acknowledged) {
        res.json({
          message: "Data inserted successfully",
          data: data,
        });
      } else {
        res.json({
          message: "Data insertion failed",
          data: data,
        });
      }
    });
    // Test route
    app.get("/", (req, res) => {
      res.send("Hello from Express + MongoDB Atlas!");
    });

    // Create a user
    // app.post("/user", async (req, res) => {
    //   const user = req.body;
    //   const result = await users.insertOne(user);
    //   res.send(result);
    // });

    // Get all users
    app.get("/users", async (req, res) => {
      const allUsers = await users.find().toArray();
      res.send(allUsers);
    });

    // Send a ping to confrim a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      " Pinged your deployment. You successfully connected to MongoDB!"
    );
  } catch (err) {
    console.error(" MongoDB connection error:", err.message);
  } finally {
    //  Ensure that the clinet will close when you finish/error
    //  await client.close();
  }
}

run().catch(console.dir);

// Test route
app.get("/", (req, res) => {
  res.send("Hello from Express + MongoDB Atlas!");
});
// Start server
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
