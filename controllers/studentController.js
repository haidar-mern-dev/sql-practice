import pool from "../db.js";

// Get all students with class + city details
export const getStudents = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.id, s.name, s.age,
             c.class_name, c.teacher,
             ci.city_name
      FROM students s
      JOIN classes c ON s.class_id = c.id
      JOIN cities ci ON s.city_id = ci.id;
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Aggregation: find max, min, avg age
export const getStats = async (req, res) => {
  try {
    const stats = await pool.query(`
      SELECT
        MAX(age) AS max_age,
        MIN(age) AS min_age,
        ROUND(AVG(age), 1) AS avg_age,
        COUNT(*) AS total_students
      FROM students;
    `);
    res.json(stats.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Top students with max age
export const getTopStudents = async (req, res) => {
  try {
    //     const result = await pool.query(`
    //    SELECT city.city_name , city.id, COUNT(student.id) AS Total_students
    //    FROM students student
    //    JOIN cities city ON student.city_id = city.id
    //    GROUP BY city.id
    //    ORDER BY Total_students DESC
    //    LIMIT 5;
    //     `);

    // inner joins
    //     const result = await pool.query(`
    //         SELECT
    //   students.name,
    //   students.age,
    //   classes.class_name,
    //   classes.teacher
    // FROM students
    // INNER JOIN classes ON students.class_id = classes.id
    // WHERE students.age = (SELECT MAX(age) FROM students);`);

    //2. LEFT JOIN all entries from left table and matched from right table
    //     const result = await pool.query(`
    //         SELECT
    //   students.name,
    //   classes.class_name
    // FROM students
    // LEFT JOIN classes ON students.class_id = classes.id`);

    // 3. RIGHT JOIN all entries from right table and matched from left table
    //     const result = await pool.query(`
    //         SELECT
    //   students.name,
    //   classes.class_name
    // FROM students
    // RIGHT JOIN classes ON students.class_id = classes.id;`);

    //4. FULL OUTER JOIN all entries from both tables
    //     const result = await pool.query(`
    //         SELECT
    //   students.name,
    //   classes.class_name
    // FROM students
    // FULL OUTER JOIN classes ON students.class_id = classes.id;`);

    // 5. CROSS JOIN Returns the cartesian product — every combination of students and classes.
    //     const result = await pool.query(`
    //         SELECT
    //     students.name,
    //     classes.class_name
    // FROM students
    // CROSS JOIN classes;`);

    //6. MULTI-TABLE JOINs
    //     const result = await pool.query(`SELECT
    //         students.id,
    //   students.name,
    //   students.age,
    //   classes.id AS class_id,
    //   classes.class_name,
    //   classes.teacher,
    //   cities.id AS city_id,
    //   cities.city_name
    // FROM students
    // INNER JOIN classes ON students.class_id = classes.id
    // INNER JOIN cities ON students.city_id = cities.id;`);

    //7. SELF JOIN (for concept) cartesian product of a table with itself
    const result = await pool.query(`
           SELECT
      s1.name AS student_name,
      s2.name AS mentor_name
    FROM students s1
    LEFT JOIN students s2 ON s1.mentor_id = s2.id`);

    //8. AGGREGATION WITH JOIN for aggrigataion functions on joined tables

    //     const result = await pool.query(`SELECT
    //   classes.class_name,
    //   AVG(students.age) AS avg_age
    // FROM students
    // INNER JOIN classes ON students.class_id = classes.id
    // GROUP BY classes.class_name`);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
