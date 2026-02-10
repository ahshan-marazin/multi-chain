// Express API to serve generated wallets
const express = require('express');
const cors = require('cors');
const generateWallets = require('./walletGenerator');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

app.get('/api/wallets', async (req, res) => {
  try {
    const wallets = await generateWallets();
    res.json(wallets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Wallet API server running on port ${PORT}`);
});
