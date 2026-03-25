const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/inventory");

app.use("/products", require("./routes/product.routes"));
app.use("/inventory", require("./routes/inventory.routes"));

app.listen(3000, () => console.log("Server running on port 3000"));