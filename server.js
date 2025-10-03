const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Smart Study Planner API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const statsRoutes = require('./routes/stats');
app.use('/api', statsRoutes);

// server/routes/emotions.js
router.post('/emotions', async (req, res) => {
  const { user_id, mood } = req.body;
  try {
    await db.query("INSERT INTO emotions (user_id, mood) VALUES (?, ?)", [user_id, mood]);
    res.status(201).json({ message: 'Mood saved' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save mood' });
  }
});s