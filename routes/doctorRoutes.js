const router = require("express").Router();
const { addDoctor, getAllDoctors } = require("../controllers/doctorController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, addDoctor);
router.get("/", getAllDoctors);

module.exports = router;
