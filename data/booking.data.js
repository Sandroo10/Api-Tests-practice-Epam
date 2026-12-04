import { randomUUID } from 'node:crypto';

export function createBookingData() {
    return {
        firstname: 'Automation',
        lastname: `QA-${randomUUID()}`,
        totalprice: 250,
        depositpaid: true,
        bookingdates: {
            checkin: '2030-05-10',
            checkout: '2030-05-15'
        },
        additionalneeds: 'Breakfast'
    };
}

export function createUpdatedBookingData(original) {
    return {
        ...original,
        firstname: 'Updated',
        totalprice: 450,
        depositpaid: false,
        bookingdates: {
            checkin: '2030-05-12',
            checkout: '2030-05-18'
        },
        additionalneeds: 'Dinner'
    };
}
