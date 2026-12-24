const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');

app.use(cors());
app.use(express.json());
app.use('/', authRoutes);

app.listen(5000, () => {
  console.log("Serveur Node.js lancé sur http://localhost:5000");
});
