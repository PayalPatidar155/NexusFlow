
const assert = require('assert');
const Telemetry = require('../models/Telemetry');

async function testTelemetryBoundaries() {
    const validCases = [
        { temperature: -50, pressure: 0, humidity: 0 },
        { temperature: 200, pressure: 1000, humidity: 100 }
    ];

    for (const [index, values] of validCases.entries()) {
        const telemetry = new Telemetry({
            sensorId: `BOUNDARY_SENSOR_${index + 1}`,
            deviceId: `BOUNDARY_DEVICE_${index + 1}`,
            ...values
        });

        await telemetry.validate();
    }

    console.log('PASS: Minimum boundary values accepted');
    console.log('PASS: Maximum boundary values accepted');

    const invalidCases = [
        { temperature: -51, pressure: 40, humidity: 50 },
        { temperature: 201, pressure: 40, humidity: 50 },
        { temperature: 85, pressure: -1, humidity: 50 },
        { temperature: 85, pressure: 1001, humidity: 50 },
        { temperature: 85, pressure: 40, humidity: -1 },
        { temperature: 85, pressure: 40, humidity: 101 }
    ];

    for (const values of invalidCases) {
        const telemetry = new Telemetry({
            sensorId: 'INVALID_BOUNDARY_SENSOR',
            deviceId: 'INVALID_BOUNDARY_DEVICE',
            ...values
        });

        await assert.rejects(
            telemetry.validate(),
            (error) => error.name === 'ValidationError'
        );
    }

    console.log('PASS: All out-of-range values rejected');
}

testTelemetryBoundaries().catch((error) => {
    console.error('FAIL:', error.message);
    process.exitCode = 1;
});
