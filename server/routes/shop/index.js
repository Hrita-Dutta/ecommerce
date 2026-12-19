const shopProductRouter = require("./products.routes");

const router = require("express").Router();

router.use("/product", shopProductRouter);

module.exports = router;
