# Restful Booker API tests

Five automated scenarios using native JavaScript fetch, `node:test`, and `node:assert/strict`. No third-party dependencies.

## Run

Install Node.js 22 or newer. From this directory:

```bash
npm test
# or
npm run test:api
```

Defaults target the public Restful Booker demo. Optional environment variables: `BASE_URL`, `BOOKER_USERNAME`, `BOOKER_PASSWORD`. Defaults use the documented public demo credentials, not production secrets.

## Scenarios

1. POST /auth: 200, JSON Content-Type, nonempty token.
2. POST /booking: 200, JSON Content-Type, positive booking ID, complete booking payload.
3. GET /booking/:id: 200, JSON Content-Type, full persisted booking.
4. PUT /booking/:id: 200, JSON Content-Type, full updated payload; GET confirms persistence.
5. DELETE /booking/:id: 201, plain text Content-Type and Created; GET confirms 404 and Not Found.

Token is obtained once and reused for authenticated update/delete and cleanup. Every CRUD test creates its own uniquely named booking, registers cleanup, and uses the returned ID. The public API may reset or be temporarily unavailable; failures are reported rather than silently retried.

## Debug with Postman

1. Create a Postman environment with `baseUrl` set to `https://restful-booker.herokuapp.com`.
2. Send POST `{{baseUrl}}/auth`, with JSON `{ "username": "admin", "password": "password123" }`. Set `Content-Type: application/json` and save the response token in the environment.
3. Send POST `{{baseUrl}}/booking` using a payload from `data/booking.data.js` (replace the generated name with a unique test name). Save the returned `bookingid` as `bookingId`.
4. GET `{{baseUrl}}/booking/{{bookingId}}` and compare the body with the request.
5. PUT the same URL with the complete updated JSON body and header `Cookie: token={{token}}`. GET again to confirm persistence.
6. DELETE the same URL with that cookie. Confirm status 201; GET again should return 404. Only delete the booking you created.

## References

- https://restful-booker.herokuapp.com/apidoc/index.html
- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- https://nodejs.org/api/test.html
