const adminProductRouter = require("./products.routes");

const express = require("express");
const router = express.Router();

router.use("/product", adminProductRouter);

module.exports = router;
