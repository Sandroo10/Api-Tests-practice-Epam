export const BASE_URL = (process.env.BASE_URL ||
    'https://restful-booker.herokuapp.com').replace(/\/+$/, '');

// Public demo credentials, not private production credentials.
export const credentials = {
    username: process.env.BOOKER_USERNAME || 'admin',
    password: process.env.BOOKER_PASSWORD || 'password123'
};
