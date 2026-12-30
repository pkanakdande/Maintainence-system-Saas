const express = require('express');
const app = express();
const dotenv = require('dotenv');
const dbconnect = require('./config/db.js');
dotenv.config();
const issueRoutes=require("./routes/issueRoutes.js")


app.use(express.json());
app.use("/api/issues",issueRoutes)
app.get('/', (req, res) => {
    res.send('FixFlow Backend is running!');
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbconnect();

    app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();