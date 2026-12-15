const assert = require('assert');
const mongoose = require('mongoose');
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '../.env')
});

const Device = require('../models/Device');
const createTelemetryModel = require('../models/createTelemetryModel');
const createPersistenceService = require('../services/telemetryPersistenceService');

async function run() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const Telemetry = createTelemetryModel(mongoose);
        const service = createPersistenceService(mongoose, Device);
        const id = `EDGE_${Date.now()}`;

        const invalidCases = [
            {
                name: 'Missing deviceId',
                payload: {
                    sensorId: `${id}_S1`,
                    temperature: 85,
                    pressure: 42,
                    humidity: 60
                }
            },
            {
                name: 'Temperature above maximum',
                payload: {
                    sensorId: `${id}_S2`,
                    deviceId: id,
                    temperature: 201,
                    pressure: 42,
                    humidity: 60
                }
            },
            {
                name: 'Humidity below minimum',
                payload: {
                    sensorId: `${id}_S3`,
                    deviceId: id,
                    temperature: 85,
                    pressure: 42,
                    humidity: -1
                }
            }
        ];

        for (const test of invalidCases) {
            await assert.rejects(
                service.saveTelemetry(test.payload),
                undefined,
                `${test.name} should be rejected`
            );
            console.log(`PASS: ${test.name} rejected`);
        }

        const stored = await Telemetry.find({
            sensorId: { $in: invalidCases.map(item => item.payload.sensorId) }
        });

        assert.strictEqual(stored.length, 0);
        console.log('PASS: Invalid telemetry was not stored');
        console.log('ALL EDGE CASE TESTS PASSED');
    } catch (error) {
        console.error('FAIL:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

run();
