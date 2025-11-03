import express from "express";
import pkg from "pg";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

// إعدادات قاعدة البيانات
const pool = new Pool({
  user: process.env.PGUSER || "postgres",
  host: process.env.PGHOST || "localhost",
  database: process.env.PGDATABASE || "postgres",
  password: process.env.PGPASSWORD || "SaifiProject", // غيّريها إلى الباسورد الفعلي عندك
  port: process.env.PGPORT || 5432,
});

// اختبار الاتصال بالداتابيس
(async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to PostgreSQL database!");
    client.release();
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
})();

// المسار الأساسي للتجربة
app.get("/", (req, res) => {
  res.send("Saifi backend is running ✅");
});

// مسار فعلي لجلب بيانات الآباء
app.get("/parents", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM parents");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching parents:", err.message);
    res.status(500).send("Server error");
  }
});

// تشغيل السيرفر
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

