const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const Device = require('../models/Device');
const createTelemetryPersistenceService = require('../services/telemetryPersistenceService');

const runTest = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected');

        const testId = `TEST_${Date.now()}`;

        await Device.findOneAndUpdate(
            { deviceId: testId },
            { $set: { deviceName: 'Persistence Test Device', status: 'offline' } },
            { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
        );

        const service = createTelemetryPersistenceService(mongoose, Device);

        const saved = await service.saveTelemetry({
            sensorId: `${testId}_SENSOR`,
            deviceId: testId,
            temperature: 85,
            pressure: 42,
            humidity: 60,
            timestamp: new Date()
        });

        const device = await Device.findOne({ deviceId: testId });

        if (!saved || !device || device.status !== 'online' || !device.lastSeen) {
            throw new Error('Persistence verification failed');
        }

        console.log('PASS: Telemetry saved in MongoDB');
        console.log('PASS: Device status updated to online');
        console.log('PASS: Device lastSeen updated');
        console.log('Telemetry ID:', saved._id.toString());
    } catch (error) {
        console.error('FAIL:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

runTest();
