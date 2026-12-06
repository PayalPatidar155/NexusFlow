
const assert = require('assert');
const Telemetry = require('../models/Telemetry');

async function testTelemetryFormat() {
    const sampleTelemetry = new Telemetry({
        sensorId: 'TURBINE_01',
        deviceId: 'DEVICE_01',
        temperature: 85,
        pressure: 42,
        humidity: 60,
        timestamp: '2026-11-19T10:30:00.000Z'
    });

    await sampleTelemetry.validate();

    assert.strictEqual(sampleTelemetry.sensorId, 'TURBINE_01');
    assert.strictEqual(sampleTelemetry.deviceId, 'DEVICE_01');
    assert.strictEqual(sampleTelemetry.temperature, 85);
    assert.strictEqual(sampleTelemetry.pressure, 42);
    assert.strictEqual(sampleTelemetry.humidity, 60);
    assert(sampleTelemetry.timestamp instanceof Date);

    console.log('PASS: Telemetry format validation successful');
    console.log('PASS: Device ID validation successful');
    console.log('PASS: ISO timestamp converted to Date');
}

testTelemetryFormat().catch((error) => {
    console.error('FAIL:', error.message);
    process.exitCode = 1;
});
