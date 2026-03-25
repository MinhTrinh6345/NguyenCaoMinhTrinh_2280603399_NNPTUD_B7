const express = require("express");
const router = express.Router();
const controller = require("../controllers/inventory.controller");

router.post("/add-stock", controller.addStock);
router.post("/remove-stock", controller.removeStock);
router.post("/reserve", controller.reserve);
router.post("/sold", controller.sold);


router.get("/", controller.getAll);
router.get("/:id", controller.getById);

module.exports = router;