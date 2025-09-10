// Import required packages
import express from 'express';
import cors from 'cors';

// Initialize the Express app
const app = express();
const PORT = 3001; 

// Use middleware
app.use(cors()); // Allows Vue frontend to request data from this server
app.use(express.json()); // Allows the server to understand JSON

// --- GPU Data ---
// This is the unique data for API
const gpus = [
  {
    id: 1,
    brand: 'NVIDIA',
    name: 'GeForce RTX 4090',
    description: 'The flagship consumer GPU, offering top-tier performance for gaming and creative workloads.',
  },
  {
    id: 2,
    brand: 'AMD',
    name: 'Radeon RX 7900 XTX',
    description: 'AMD\'s top competitor, known for its strong rasterization performance and value.',
  },
  {
    id: 3,
    brand: 'NVIDIA',
    name: 'GeForce RTX 4070 Ti SUPER',
    description: 'A popular high-end choice that balances price and excellent 1440p/4K gaming capabilities.',
  },
  {
    id: 4,
    brand: 'AMD',
    name: 'Radeon RX 7800 XT',
    description: 'Often considered the king of mid-range GPUs, providing fantastic 1440p gaming performance.',
  },
];

// --- API Endpoint ---
// defines the GET endpoint
app.get('/api/gpus', (req, res) => {
  console.log('Request received for /api/gpus');
  res.json(gpus); // Sends GPU array back as a JSON response
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});