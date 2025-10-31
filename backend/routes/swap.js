const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Dummy swap requests
let swaps = [
  { id: 1, from: 'User1', to: 'User2', status: 'pending' }
];

router.get('/swap-requests', auth, (req, res) => {
  res.json(swaps);
});

router.post('/swap-requests', auth, (req, res) => {
  const { from, to } = req.body;
  if (!from || !to)
    return res.status(400).json({ error: 'Missing swap info' });

  const swap = { id: swaps.length + 1, from, to, status: 'pending' };
  swaps.push(swap);
  res.json(swap);
});

module.exports = router;
