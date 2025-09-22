// This is the final server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Store the last 20 readings for our charts
let metricsHistory = [];

app.use(cors());
app.use(express.json());

// Endpoint for the dashboard to GET data from
app.get('/metrics', (req, res) => {
  res.json(metricsHistory);
});

// Endpoint for the agent to POST data to
app.post('/submit-metric', (req, res) => {
  metricsHistory.unshift(req.body);
  if (metricsHistory.length > 20) {
    metricsHistory.pop();
  }
  console.log(`Server received data. History size: ${metricsHistory.length}`);
  res.status(200).send({ message: "Data received" });
});

app.listen(port, () => {
  console.log(`Simulated AWS server listening at http://localhost:${port}`);
});