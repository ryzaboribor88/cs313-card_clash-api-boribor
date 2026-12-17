
const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const routes = require('./routes');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');
const currentUser = require('./middlewares/current-user');
const morgan = require('morgan');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigins }));
app.use(express.json());
app.use(morgan('combined'));

if (process.env.NODE_ENV !== 'production') {
  app.use(currentUser);
}

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
