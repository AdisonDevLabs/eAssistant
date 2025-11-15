import { db } from '../config/database.js';

// We only select the columns needed for the list view
// This is an optimization. No need to send the giant 'official_text'.

// The 'findById' function to add
const findById = async (id) => {
  try {
    // Select the full text this time
    const { rows } = await db.query(
      'SELECT id, service_name, official_text FROM services WHERE id = $1',
      [id]
    );
    return rows[0]; // Returns the service object or undefined
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};


const findAll = async () => {
  try {
    const { rows } = await db.query(
      'SELECT id, service_name, category FROM services'
    );
    return rows;
  } catch (error) {
    // Re-throw the error to be caught by the service/controller
    throw new Error(`Database error: ${error.message}`);
  }
};

// We will add more functions here later (like findById)
export const serviceModel = {
  findAll,
  findById,
};