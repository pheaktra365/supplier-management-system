const express = require("express");
const cors = require("cors");
const config = require("./utils/config");
const { testConnection } = require("./utils/connection");
const supplierRoutes = require("./routes/supplierRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Supplier Management System API is running!" });
});

app.use("/api/suppliers", supplierRoutes);

app.listen(config.port, async () => {
  console.log(`Server is running on http://localhost:${config.port}`);
  await testConnection();
});