const express = require("express");

require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

const logger = require("./middleware/logger");

// connect database
connectDB();

app.use(express.json());

//ROUTES
const transactionRoutes = require("./routes/transactionRoutes");

app.use(logger);

app.use("/transactions", transactionRoutes);

const PORT = process.env.PORT || 3006;

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
