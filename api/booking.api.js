import { BASE_URL, credentials } from '../config.js';

async function request(path, { method = 'GET', body, token } = {}) {
    const headers = { Accept: 'application/json' };

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers.Cookie = `token=${token}`;
    }

    return fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: AbortSignal.timeout(20000)
    });
}

export const bookingApi = {
    createToken() {
        return request('/auth', { method: 'POST', body: credentials });
    },
    createBooking(booking) {
        return request('/booking', { method: 'POST', body: booking });
    },
    getBooking(id) {
        return request(`/booking/${id}`);
    },
    updateBooking(id, booking, token) {
        return request(`/booking/${id}`, { method: 'PUT', body: booking, token });
    },
    deleteBooking(id, token) {
        return request(`/booking/${id}`, { method: 'DELETE', token });
    }
};
