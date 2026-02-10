const express = require('express');
const router = express.Router();
const { fibonacci, filterPrimes, lcmOfArray, hcfOfArray } = require('../utils/math');
const { askAI } = require('../utils/ai');

const MAX_ARRAY_LENGTH = 1000;
const MAX_FIB_N = 1000;

function singleKeyBody(body) {
  const keys = Object.keys(body || {});
  if (keys.length !== 1) return null;
  return keys[0];
}

router.post('/', async (req, res) => {
  try {
    const key = singleKeyBody(req.body);
    if (!key) {
      return res.status(400).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
        error: 'Request body must contain exactly one key',
      });
    }

    switch (key) {
      case 'fibonacci': {
        const n = req.body.fibonacci;
        if (!Number.isInteger(n) || n < 1 || n > MAX_FIB_N) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: `fibonacci must be an integer between 1 and ${MAX_FIB_N}`,
          });
        }
        const data = fibonacci(n);
        return res.status(200).json({ is_success: true, official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in', data });
      }

      case 'prime': {
        const arr = req.body.prime;
        if (!Array.isArray(arr) || arr.length === 0 || arr.length > MAX_ARRAY_LENGTH) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: `prime must be a non-empty array with up to ${MAX_ARRAY_LENGTH} integers`,
          });
        }
        if (!arr.every(Number.isInteger)) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: 'prime array must contain only integers',
          });
        }
        const data = filterPrimes(arr);
        return res.status(200).json({ is_success: true, official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in', data });
      }

      case 'lcm': {
        const arr = req.body.lcm;
        if (!Array.isArray(arr) || arr.length === 0 || arr.length > MAX_ARRAY_LENGTH) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: `lcm must be a non-empty array with up to ${MAX_ARRAY_LENGTH} integers`,
          });
        }
        if (!arr.every(Number.isInteger)) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: 'lcm array must contain only integers',
          });
        }
        const data = lcmOfArray(arr);
        return res.status(200).json({ is_success: true, official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in', data });
      }

      case 'hcf': {
        const arr = req.body.hcf;
        if (!Array.isArray(arr) || arr.length === 0 || arr.length > MAX_ARRAY_LENGTH) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: `hcf must be a non-empty array with up to ${MAX_ARRAY_LENGTH} integers`,
          });
        }
        if (!arr.every(Number.isInteger)) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: 'hcf array must contain only integers',
          });
        }
        const data = hcfOfArray(arr);
        return res.status(200).json({ is_success: true, official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in', data });
      }

      case 'AI': {
        const q = req.body.AI;
        if (typeof q !== 'string' || q.trim().length === 0 || q.length > 1000) {
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: 'AI must be a non-empty string (max 1000 chars)',
          });
        }

        
        try {
          const raw = await askAI(q);
          const sanitized = String(raw || '').trim().split(/\s+/)[0] || '';
          if (!sanitized) {
            return res.status(500).json({
              is_success: false,
              official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
              error: 'AI returned an empty response',
            });
          }
          return res.status(200).json({ is_success: true, official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in', data: sanitized });
        } catch (err) {
         
          console.error('AI error', err && err.toString ? err.toString() : err);
          return res.status(500).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
            error: 'AI service error',
          });
        }
      }

      default:
        return res.status(400).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
          error: 'Unsupported key provided',
        });
    }
  } catch (err) {
    
    console.error(err && err.stack ? err.stack : err);
    return res.status(500).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL || 'anmol0363.be23@chitkara.edu.in',
      error: 'Internal Server Error',
    });
  }
});

module.exports = router;



