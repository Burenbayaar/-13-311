require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const rateLimiter = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const urlRoutes = require('./routes/urlRoutes');
const redirectRoutes = require('./routes/redirectRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(rateLimiter);

// Routes
app.use('/api', urlRoutes);
app.use('/', redirectRoutes);

// Central error handler (must be last)
app.use(errorHandler);

module.exports = app;
