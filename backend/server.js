const express = require('express');
const cors = require('cors');
const app = express();
const logger = require('./middleware/logger');
const shortRoutes = require('./routes/shortRoutes');
require('dotenv').config();
require('./db');

app.use(cors());
app.use(express.json());
app.use(logger); // logging middleware

app.use('/shorturls', shortRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
