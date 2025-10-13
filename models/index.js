const sequelize = require('../config/db');
const User = require('./user');
const Doctor = require('./doctor');
const Appointment = require('./appointment');

module.exports = { sequelize, User, Doctor, Appointment };
