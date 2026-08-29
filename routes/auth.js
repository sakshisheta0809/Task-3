const express = require("express");
const router = express.Router();
const ac = require("../controller/auth");


router.post("/add", ac.createData);
router.get("/view", ac.viewData);
router.get("/view/:id", ac.viewSingleData);
router.patch("/update/:id", ac.editData);
router.delete("/delete/:id", ac.deleteData);

module.exports = router;