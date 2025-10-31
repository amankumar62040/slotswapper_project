const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Dummy events array for testing
const events = [
  { id: 1, title: 'Morning Yoga', time: '7:00 AM' },
  { id: 2, title: 'Work Slot', time: '9:00 AM' },
  { id: 3, title: 'Meeting with Team', time: '2:00 PM' }
];

router.get('/', auth, async (req, res) => {
  res.json(events);
});

router.post('/', auth, async (req, res) => {
  const { title, time } = req.body;
  if (!title || !time)
    return res.status(400).json({ error: 'Missing fields' });

  const newEvent = { id: events.length + 1, title, time };
  events.push(newEvent);
  res.json(newEvent);
});

module.exports = router;
