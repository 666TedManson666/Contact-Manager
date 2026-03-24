'use strict';

const pool        = require('../db');
const { sendContactEmail } = require('./emailController');

// GET /api/contacts
const getAllContacts = async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM contacts ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

// GET /api/contacts/:id
const getContactById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM contacts WHERE id = $1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Contact not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

// POST /api/contacts
const createContact = async (req, res, next) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO contacts (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name.trim(), email.trim(), subject.trim(), message.trim()]
    );

    const newContact = rows[0];

    // Send email notification (non-blocking — don't fail the request if email fails)
    sendContactEmail(newContact).catch((err) =>
      console.error('[EMAIL] Failed to send notification:', err.message)
    );

    res.status(201).json(newContact);
  } catch (err) {
    next(err);
  }
};

// PUT /api/contacts/:id
const updateContact = async (req, res, next) => {
  const { id } = req.params;
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE contacts
          SET name=$1, email=$2, subject=$3, message=$4
        WHERE id=$5
        RETURNING *`,
      [name.trim(), email.trim(), subject.trim(), message.trim(), id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Contact not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/contacts/:id
const deleteContact = async (req, res, next) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM contacts WHERE id = $1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Contact not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
};
