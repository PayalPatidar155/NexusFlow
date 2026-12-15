const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Telemetry = require('../models/Telemetry');
const createTelemetryQueryService = require('../services/telemetryQueryService');

const runTests = async () => {
    try {
        await connectDB();

        const service = createTelemetryQueryService(Telemetry);
        const sensorId = 'QUERY_TEST_SENSOR';
        const deviceId = 'QUERY_TEST_DEVICE';

        await Telemetry.deleteMany({ sensorId });

        const baseTime = Date.now();

        await Telemetry.insertMany([
            {
                sensorId,
                deviceId,
                temperature: 70,
                pressure: 40,
                humidity: 50,
                timestamp: new Date(baseTime - 3000)
            },
            {
                sensorId,
                deviceId,
                temperature: 80,
                pressure: 45,
                humidity: 55,
                timestamp: new Date(baseTime - 2000)
            },
            {
                sensorId,
                deviceId,
                temperature: 90,
                pressure: 50,
                humidity: 60,
                timestamp: new Date(baseTime - 1000)
            }
        ]);

        const latest = await service.getLatestBySensor(sensorId);
        if (latest.temperature !== 90) {
            throw new Error('Latest telemetry test failed');
        }
        console.log('PASS: Latest telemetry retrieval');

        const history = await service.getHistory({ sensorId });
        if (history.total !== 3 || history.data.length !== 3) {
            throw new Error('Sensor history test failed');
        }
        console.log('PASS: Sensor history retrieval');

        const deviceHistory = await service.getHistory({ deviceId });
        if (deviceHistory.total !== 3) {
            throw new Error('Device history test failed');
        }
        console.log('PASS: Device history retrieval');

        const dateHistory = await service.getHistory({
            sensorId,
            startDate: new Date(baseTime - 2500),
            endDate: new Date(baseTime)
        });
        if (dateHistory.total !== 2) {
            throw new Error('Date-range test failed');
        }
        console.log('PASS: Date-range filtering');

        const page = await service.getHistory({
            sensorId,
            page: 2,
            limit: 2
        });
        if (
            page.data.length !== 1 ||
            page.total !== 3 ||
            page.totalPages !== 2
        ) {
            throw new Error('Pagination test failed');
        }
        console.log('PASS: Pagination');

        let rejected = false;
        try {
            await service.getHistory({ page: 0 });
        } catch {
            rejected = true;
        }
        if (!rejected) throw new Error('Invalid pagination was accepted');
        console.log('PASS: Invalid pagination rejected');

        console.log('ALL TELEMETRY QUERY TESTS PASSED');
    } catch (error) {
        console.error('FAIL:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

runTests();
