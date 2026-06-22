const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database" for user authentication (for demonstration purposes only)
const users = [
  { username: 'user', password: 'password', token: 'fake-jwt-token' }
];

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ success: true, token: user.token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Disaster data endpoint (requires no authentication for this prototype)
app.get('/api/disasters', async (req, res) => {
  try {
    const disasterApiUrl = 'https://eonet.gsfc.nasa.gov/api/v3/events?status=open';
    const response = await axios.get(disasterApiUrl);
    const disasterData = response.data;
    res.status(200).json(disasterData);
  } catch (error) {
    console.error('Error fetching disaster data:', error);
    res.status(500).json({ message: 'Error fetching disaster data', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
