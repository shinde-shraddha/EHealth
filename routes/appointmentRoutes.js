const router = require("express").Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { bookAppointment } = require("../controllers/appointmentController");

router.post("/book", verifyToken, bookAppointment);

module.exports = router;
