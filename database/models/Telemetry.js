const mongoose = require('mongoose');
const createTelemetryModel = require('./createTelemetryModel');

module.exports = createTelemetryModel(mongoose);
