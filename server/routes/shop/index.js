const shopProductRouter = require("./products.routes");
const shopCartRouter = require("./cart.routes");

const router = require("express").Router();

router.use("/product", shopProductRouter);
router.use("/cart", shopCartRouter);

module.exports = router;
