const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://product_db:r0wzFeJuO4CZEKB8@cluster0.6dcy7ej.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("smart express is running");
});

async function run() {
  try {
    // 1. CONNECT - This must happen before defining routes that use the connection
    await client.connect();
    const db = client.db("smart_db");
    const productionCollection = db.collection("products"); // 2. DEFINE ROUTE - Now the collection is accessible

    app.post("/products", async (req, res) => {
      const newProduct = req.body; // 💡 OPTIONAL: Add some console logging to confirm req.body is correct

      console.log("Product received:", newProduct);

      const result = await productionCollection.insertOne(newProduct);
      res.send(result);
    });

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } catch (error) {
    // Log any errors during connection or initial setup
    console.error("MongoDB setup error:", error);
  } // 3. REMOVE client.close() from here! The connection must stay open.
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
