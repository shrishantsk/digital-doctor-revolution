const fetch = require('node-fetch');

const AI_BASE_URL = process.env.AI_BASE_URL || 'http://localhost:8000';

async function validatePrescription(prescription) {
  const res = await fetch(`${AI_BASE_URL}/api/ai/prescription/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(prescription)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`AI service error: ${res.status} ${text}`);
  }
  return res.json();
}

module.exports = { validatePrescription };



