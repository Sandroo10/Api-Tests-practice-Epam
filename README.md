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

### Manual API verification checklist

- [x] Configure a Postman environment with `baseUrl` set to `https://restful-booker.herokuapp.com`.
- [x] Generate an authentication token using `POST /auth` and store it as an environment variable.
- [x] Create a booking using `POST /booking` and save the returned booking ID.
- [x] Retrieve the created booking using `GET /booking/:id` and validate the response body.
- [x] Update the booking using `PUT /booking/:id` with the authentication token.
- [x] Retrieve the updated booking to confirm data persistence.
- [x] Delete the booking using `DELETE /booking/:id` with the authentication token.
- [x] Verify that retrieving the deleted booking returns `404 Not Found`.
- [x] Verify expected HTTP status codes.
- [x] Verify response headers and Content-Type.
- [x] Verify response body structure and values.
- [x] Verify authentication token and booking ID reuse.

## References

- [Restful Booker API Documentation](https://restful-booker.herokuapp.com/apidoc/index.html)
- [JavaScript Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Node.js Test Runner](https://nodejs.org/api/test.html)