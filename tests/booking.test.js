import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { bookingApi } from '../api/booking.api.js';
import { createBookingData, createUpdatedBookingData } from '../data/booking.data.js';

function assertJsonHeaders(response) {
    assert.match(response.headers.get('content-type') ?? '',
        /^application\/json(?:\s*;|$)/i, 'Expected a JSON response');
}

function assertTextHeaders(response) {
    assert.match(response.headers.get('content-type') ?? '',
        /^text\/plain(?:\s*;|$)/i, 'Expected a plain text response');
}

async function assertJsonResponse(response, expectedStatus) {
    assert.equal(response.status, expectedStatus, 'Unexpected HTTP status');
    assertJsonHeaders(response);
    return response.json();
}

function assertToken(body) {
    assert.equal(typeof body.token, 'string', 'Token must be a string');
    assert.ok(body.token.trim().length > 0, 'Token must not be empty');
}

// Each CRUD scenario owns its booking and registers cleanup as soon as it has an ID.
async function createTestBooking(t, token) {
    const payload = createBookingData();
    const response = await bookingApi.createBooking(payload);
    const body = await assertJsonResponse(response, 200);
    assert.ok(Number.isInteger(body.bookingid) && body.bookingid > 0,
        'Expected a positive integer booking ID');

    const id = body.bookingid;
    let deleted = false;
    t.after(async () => {
        if (!deleted) {
            const result = await bookingApi.deleteBooking(id, token);
            assert.equal(result.status, 201, `Cleanup failed for booking ${id}`);
            await result.text();
        }
    });

    assert.deepEqual(body.booking, payload, 'Created booking must match request');
    return { id, payload, markDeleted: () => { deleted = true; } };
}

describe('Restful Booker API', { concurrency: false }, () => {
    let token;
    let authResponse;
    let authBody;

    before(async () => {
        authResponse = await bookingApi.createToken();
        authBody = await assertJsonResponse(authResponse, 200);
        assertToken(authBody);
        token = authBody.token;
    });

    test('01 - Create an authentication token', () => {
        assert.equal(authResponse.status, 200);
        assertJsonHeaders(authResponse);
        assertToken(authBody);
    });

    test('02 - Create a booking', async (t) => {
        await createTestBooking(t, token);
    });

    test('03 - Get a created booking by ID', async (t) => {
        const { id, payload } = await createTestBooking(t, token);
        const response = await bookingApi.getBooking(id);
        const body = await assertJsonResponse(response, 200);
        assert.deepEqual(body, payload, 'Retrieved booking must match created booking');
    });

    test('04 - Update an existing booking', async (t) => {
        const { id, payload } = await createTestBooking(t, token);
        const updated = createUpdatedBookingData(payload);

        const response = await bookingApi.updateBooking(id, updated, token);
        const body = await assertJsonResponse(response, 200);
        assert.deepEqual(body, updated, 'PUT response must match updated data');

        const getResponse = await bookingApi.getBooking(id);
        const savedBooking = await assertJsonResponse(getResponse, 200);
        assert.deepEqual(savedBooking, updated, 'Updated data must be persisted');
    });

    test('05 - Delete a booking and verify it no longer exists', async (t) => {
        const { id, markDeleted } = await createTestBooking(t, token);
        const response = await bookingApi.deleteBooking(id, token);

        assert.equal(response.status, 201, 'Expected successful deletion');
        markDeleted();
        assertTextHeaders(response);
        assert.equal(await response.text(), 'Created');

        const getResponse = await bookingApi.getBooking(id);
        assert.equal(getResponse.status, 404, 'Deleted booking must not exist');
        assertTextHeaders(getResponse);
        assert.equal(await getResponse.text(), 'Not Found');
    });
});
