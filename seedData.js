import pool from "./db.js";

const seedData = async () => {
  try {
    await pool.query(`
      INSERT INTO classes (class_name, teacher)
      VALUES 
      ('10th Grade', 'Mr. Ahmed'),
      ('9th Grade', 'Miss Fatima'),
      ('8th Grade', 'Mr. Bilal');
    `);

    await pool.query(`
      INSERT INTO cities (city_name)
      VALUES 
      ('Lahore'),
      ('Karachi'),
      ('Islamabad');
    `);

    await pool.query(`
      INSERT INTO students (name, age, class_id, city_id)
      VALUES 
      ('Haidar Ali', 16, 1, 1),
      ('Ayesha', 16, 1, 2),
      ('Bilal', 15, 2, 3),
      ('Sara', 14, 3, 1),
      ('Usman', 17, 2, 2);
    `);

    console.log("✅ Dummy data inserted successfully!");
  } catch (err) {
    console.error("❌ Error inserting data:", err.message);
  } finally {
    pool.end();
  }
};

seedData();
