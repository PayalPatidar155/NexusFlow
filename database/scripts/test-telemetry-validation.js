

const mongoose = require('mongoose');
const Telemetry = require('../models/Telemetry');
const connectDB = require('../config/db');

async function testValidation() {
    try {
        await connectDB();

        const validData = new Telemetry({
            sensorId: 'SENSOR_01',
            deviceId: 'DEVICE_01',
            temperature: 85,
            pressure: 40,
            humidity: 55
        });

        await validData.validate();
        console.log('PASS: Valid telemetry data accepted');

        const invalidData = new Telemetry({
            sensorId: 'SENSOR_02',
            deviceId: 'DEVICE_02',
            temperature: 250,
            pressure: -10,
            humidity: 120
        });

        try {
            await invalidData.validate();
            throw new Error('Invalid telemetry data was accepted');
        } catch (error) {
            if (error.name !== 'ValidationError') {
                throw error;
            }

            console.log('PASS: Invalid telemetry data rejected');
        }

    } catch (error) {
        console.error('FAIL:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

testValidation();
