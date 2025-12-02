import pool from "./db.js";

const createTables = async () => {
  try {
    // 🏙 Cities
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cities (
        id SERIAL PRIMARY KEY,
        city_name VARCHAR(100) NOT NULL
      );
    `);

    // 🏫 Classes
    await pool.query(`
      CREATE TABLE IF NOT EXISTS classes (
        id SERIAL PRIMARY KEY,
        class_name VARCHAR(100) NOT NULL,
        teacher VARCHAR(100) NOT NULL
      );
    `);

    // 👨‍🎓 Students
    await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        age INT NOT NULL,
        class_id INT REFERENCES classes(id),
        city_id INT REFERENCES cities(id)
      );
    `);

    console.log("✅ Tables created successfully!");
  } catch (err) {
    console.error("❌ Error creating tables:", err.message);
  } finally {
    pool.end();
  }
};

createTables();
