const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bfhlRouter = require('./routes/bfhl');
const healthRouter = require('./routes/health');

const app = express();


app.use(helmet());


app.use(express.json({ limit: '100kb' }));


const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);


app.use((req, res, next) => {
  if (req.method !== 'GET') {
    const ct = req.headers['content-type'] || '';
    if (!ct.includes('application/json')) {
      return res.status(400).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
        error: 'Content-Type must be application/json',
      });
    }
  }
  next();
});

app.use('/bfhl', bfhlRouter);
app.use('/health', healthRouter);


app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
    error: 'Not Found',
  });
});


app.use((err, req, res, next) => { 
  console.error(err && err.stack ? err.stack : err);
  res.status(500).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
    error: 'Internal Server Error',
  });
});

module.exports = app;

