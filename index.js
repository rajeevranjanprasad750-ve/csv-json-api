const fs = require("fs");
const express = require("express");
const pool = require("./db");
require("dotenv").config();

const app = express();
const port = process.env.PORT;
const csvPath = process.env.CSV_PATH;

// Helper to handle nested keys like name.firstName
function setNestedValue(obj, path, value) {
  const keys = path.split(".");
  let curr = obj;
  while (keys.length > 1) {
    const key = keys.shift();
    if (!curr[key]) curr[key] = {};
    curr = curr[key];
  }
  curr[keys[0]] = value;
}

// Parse CSV → JSON manually
function parseCSV(csv) {
  const [headerLine, ...lines] = csv.trim().split("\n");
  const headers = headerLine.split(",").map(h => h.trim());
  const records = [];

  for (const line of lines) {
    const values = line.split(",").map(v => v.trim());
    const obj = {};
    for (let i = 0; i < headers.length; i++) {
      setNestedValue(obj, headers[i], values[i]);
    }
    records.push(obj);
  }
  return records;
}

// Route: /upload → read CSV, insert into DB, print distribution
app.get("/upload", async (req, res) => {
  try {
    const csv = fs.readFileSync(csvPath, "utf8");
    const records = parseCSV(csv);

    for (const r of records) {
      const name = `${r.name.firstName} ${r.name.lastName}`;
      const age = parseInt(r.age);
      const address = r.address || {};
      delete r.name;
      delete r.age;
      delete r.address;
      const additional_info = r;

      await pool.query(
        "INSERT INTO users (name, age, address, additional_info) VALUES ($1, $2, $3, $4)",
        [name, age, address, additional_info]
      );
    }

    const result = await pool.query("SELECT age FROM users");
    const ages = result.rows.map(r => r.age);
    console.log("Age Distribution:", getAgeDistribution(ages));

    res.send("✅ Data uploaded successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Something went wrong");
  }
});

function getAgeDistribution(ages) {
  const total = ages.length;
  const dist = { "<20": 0, "20-40": 0, "40-60": 0, ">60": 0 };
  ages.forEach(age => {
    if (age < 20) dist["<20"]++;
    else if (age <= 40) dist["20-40"]++;
    else if (age <= 60) dist["40-60"]++;
    else dist[">60"]++;
  });
  for (const key in dist)
    dist[key] = ((dist[key] / total) * 100).toFixed(2) + "%";
  return dist;
}

app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
