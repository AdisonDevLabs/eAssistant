import { db } from '../config/database.js';

// Find a cached translation
const findByServiceAndLanguage = async (serviceId, language) => {
  try {
    const { rows } = await db.query(
      'SELECT simplified_text FROM translations WHERE service_id = $1 AND language = $2',
      [serviceId, language]
    );
    return rows[0]; // Returns { simplified_text: "..." } or undefined
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Create a new cached translation
const create = async (serviceId, language, simplifiedText) => {
  try {
    const { rows } = await db.query(
      'INSERT INTO translations (service_id, language, simplified_text) VALUES ($1, $2, $3) RETURNING *',
      [serviceId, language, simplifiedText]
    );
    return rows[0];
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

export const translationModel = {
  findByServiceAndLanguage,
  create,
};