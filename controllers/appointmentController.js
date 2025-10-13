const Appointment = require("../models/appointment");
const sendEmail = require("../config/nodemailer");

exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date } = req.body;

    if (!req.user.email) return res.status(400).json({ error: "User email not found" });

    const appointment = await Appointment.create({
      doctorId,
      userId: req.user.id,
      date
    });

    await sendEmail(
      req.user.email,
      "Appointment Confirmation",
      `Hello! Your appointment is booked for ${date}.`
    );

    res.status(201).json({ message: "Appointment booked successfully", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
