const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.jkw3zok.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// MongoDB Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client
    await client.connect();

    const groupsCollection = client.db('groupDB').collection('groups');

    // Get all groups
    app.get('/groups', async (req, res) => {
      const result = await groupsCollection.find().toArray();
      res.send(result);
    });

    // Get single group
    app.get('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const result = await groupsCollection.findOne({ _id: new ObjectId(id) });
      res.send(result);
    });

    // Create a group
    app.post('/groups', async (req, res) => {
      const group = req.body;
      const result = await groupsCollection.insertOne(group);
      res.send(result);
    });

    // Delete a group
    app.delete('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const result = await groupsCollection.deleteOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });

    app.put('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const updatedGroup = req.body;

      const filter = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          category: updatedGroup.category,
          description: updatedGroup.description,
          location: updatedGroup.location,
          maxMembers: updatedGroup.maxMembers,
          startDate: updatedGroup.startDate,
          imageURL: updatedGroup.imageURL,
        },
      };

      const result = await groupsCollection.updateOne(filter, updateDoc);
      res.send(result);
    });

    // Test MongoDB connection
    await client.db('admin').command({ ping: 1 });
    console.log('✅ Connected to MongoDB!');
  } finally {
    // Optionally keep this open during development
    // await client.close();
  }
}

run().catch(console.dir);

// Root endpoint
app.get('/', (req, res) => {
  res.send('hobbyhub is running');
});

// Server start
app.listen(port, () => {
  console.log(`✅ Server is running on port ${port}`);
});
