const { pool } = require('../config/mysql');

exports.getMe = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT id, email, role, first_name, last_name, phone_number, date_of_birth, gender, address, profile_picture, is_verified, created_at, updated_at FROM users WHERE id = ?', [req.user.userId]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
};

exports.updateMe = async (req, res, next) => {
  try {
    const { first_name, last_name, phone_number, date_of_birth, gender, address, profile_picture } = req.body;
    await pool.execute(
      `UPDATE users SET first_name = COALESCE(?, first_name), last_name = COALESCE(?, last_name), phone_number = COALESCE(?, phone_number), date_of_birth = COALESCE(?, date_of_birth), gender = COALESCE(?, gender), address = COALESCE(?, address), profile_picture = COALESCE(?, profile_picture) WHERE id = ?`,
      [first_name, last_name, phone_number, date_of_birth, gender, address, profile_picture, req.user.userId]
    );
    const [rows] = await pool.execute('SELECT id, email, role, first_name, last_name, phone_number, date_of_birth, gender, address, profile_picture, is_verified, created_at, updated_at FROM users WHERE id = ?', [req.user.userId]);
    return res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
};

exports.listUsers = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT id, email, role, first_name, last_name, created_at FROM users ORDER BY created_at DESC');
    return res.json({ success: true, data: rows });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT id, email, role, first_name, last_name, created_at FROM users WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
};

exports.removeById = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, message: 'User deleted' });
  } catch (err) { next(err); }
};



