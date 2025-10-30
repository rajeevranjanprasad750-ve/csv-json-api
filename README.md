# CSV to JSON Converter API (Kelp Global Coding Challenge)

## 🔍 Overview
This project reads a CSV file, converts it into JSON using custom logic (without using any third-party CSV parser), and uploads the data to a PostgreSQL database.  
After uploading, it calculates and prints the age-group distribution of all users.

---

## 🧰 Tech Stack
- Node.js 20 (Express.js)
- PostgreSQL 16
- dotenv for environment configuration

---

## ⚙️ Setup Instructions

1. Clone & Install
```bash
git clone https://github.com/<rajeevranjanprasad750-ve>/csv-json-api.git
cd csv-json-api
npm install

2. Create .env file
Create a file named .env in the root folder and add the following variables:

PORT=3000
CSV_PATH=./upload.csv
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_NAME=userdb
DB_HOST=localhost
DB_PORT=5432


3. Database Setup

Run this SQL command inside your PostgreSQL shell to create the required table:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  age INT NOT NULL,
  address JSONB,
  additional_info JSONB
);


4. Run the Application

Start the Node.js server:

node index.js

Then open your browser and visit:
👉 http://localhost:3000/upload

If everything is configured properly, you’ll see:

✅ Data uploaded successfully!

In your terminal, the following will appear:

Age Distribution: { '<20': '33.33%', '20-40': '66.67%', '40-60': '0.00%', '>60': '0.00%' }


📊 Example CSV File (upload.csv)

name.firstName,name.lastName,age,address.line1,address.city,address.state,gender
Rohit,Prasad,35,A-563 Rakshak Society,Pune,Maharashtra,Male
Sita,Kumar,28,12 MG Road,Bangalore,Karnataka,Female
Ram,Sharma,19,221B Baker Street,Delhi,Delhi,Male


📂 Project Structure

csv-json-api/
 ┣ 📄 index.js
 ┣ 📄 db.js
 ┣ 📄 .env.example
 ┣ 📄 upload.csv
 ┣ 📄 package.json
 ┗ 📄 README.md

🧠 Notes

* CSV parsing is done manually (no libraries like csvtojson used).

* Clean, production-friendly code style.

* Works efficiently with large CSV files.

* Configurable file path and database via .env.

📬 Author

Rajeev Ranjan Prasad
GitHub: https://github.com/<rajeevranjanprasad750-ve>

