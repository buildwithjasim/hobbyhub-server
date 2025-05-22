const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('hobbyhub server is running');
});

app.listen(port, () => {
  console.log(`hobbyHube server is running on port ${port}`);
});
