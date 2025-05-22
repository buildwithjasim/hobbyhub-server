const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.jkw3zok.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('hobbyhub server is running');
});

// backend for all group

app.get('/groups', async (req, res) => {
  const result = await groupCollection.find().toArray();
  res.send(result);
});

// create group server
app.post('/groups', async (req, res) => {
  const newGroup = req.body;
  const result = await groupCollection.insertOne(newGroup);
  res.send(result);
});

// backend for groupDetails
// Get single group
app.get('/groups/:id', async (req, res) => {
  const id = req.params.id;
  const group = await groupCollection.findOne({ _id: new ObjectId(id) });
  res.send(group);
});

// Join group
app.post('/joinGroup', async (req, res) => {
  const joinData = req.body;
  const exists = await joinedGroupsCollection.findOne({
    groupId: joinData.groupId,
    userEmail: joinData.userEmail,
  });

  if (exists) {
    return res.send({ message: 'Already joined' });
  }

  const result = await joinedGroupsCollection.insertOne(joinData);
  res.send(result);
});

app.listen(port, () => {
  console.log(`hobbyHube server is running on port ${port}`);
});
