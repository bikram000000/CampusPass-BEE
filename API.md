# CampusPass API

All endpoints begin with `/api`. Protected endpoints require the HttpOnly `campus.sid` session cookie created at login. Requests with JSON bodies use `Content-Type: application/json`; event create/update accepts `multipart/form-data` for an optional `poster` image.

## Authentication

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/signup` | Create a student or faculty account. Faculty registration also requires `facultyCode`. |
| POST | `/auth/login` | Sign in with email, password and role. |
| GET | `/auth/me` | Get the signed-in user. |
| POST | `/auth/logout` | Destroy the server-side session. |
| PUT | `/profile` | Update the signed-in user's name and department. |

## Events and bookings

| Method | Route | Access | Purpose |
| --- | --- | --- |
| GET | `/events` | Signed in | List events. |
| POST | `/events` | Faculty | Create an event, optionally uploading one poster. |
| PUT | `/events/:id` | Owning faculty | Update an event. |
| DELETE | `/events/:id` | Owning faculty | Delete an unbooked event. |
| POST | `/quote` | Student | Calculate the server-owned booking total. |
| GET | `/tickets` | Signed in | Get the current user's bookings. |
| POST | `/tickets` | Student | Reserve 1-4 passes with capacity and duplicate-booking protection. |
| DELETE | `/tickets/:id` | Ticket owner | Cancel an eligible booking. |
| GET | `/events/:id/attendees` | Owning faculty | Read the event's booking list. |
| POST | `/events/:id/cancel` | Owning faculty | Cancel an event and its active bookings. |
| POST | `/events/:id/check-in` | Owning faculty | Check in an active booking. |

## Wishlist and health

`GET /wishlist`, `POST /wishlist/:id` and `DELETE /wishlist/:id` manage saved events. `GET /health` checks the API and MongoDB connection.

## Validation and security

- Mongoose unique indexes protect emails, event IDs, ticket IDs and active event/email registrations.
- bcrypt stores password hashes; plain passwords are never persisted.
- JWT stays inside the server-side MongoDB session, not localStorage.
- Role middleware protects faculty routes and ownership checks protect event-management routes.
- Multer accepts one JPEG, PNG or WebP poster up to 5 MB.
- The booking endpoint performs a conditional, atomic seat increment and calculates the final price on the server.
