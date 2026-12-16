
// Builds the Express app. Does NOT start listening - server.js does that.
const express = require('express');
const path = require('path');
const routes = require('./routes');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');
const currentUser = require('./middlewares/current-user');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(morgan('combined'));

if (process.env.NODE_ENV !== 'production') {
  app.use(currentUser);
}

// Serve uploaded cover images.
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Hub Contract: every endpoint lives under /api/v1
app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
