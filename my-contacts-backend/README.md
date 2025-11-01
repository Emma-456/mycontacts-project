# My Contacts Backend API

This is a small Express.js REST API for managing user contacts. The project uses MongoDB (Mongoose) for data storage, JSON Web Tokens (JWT) for authentication, and bcrypt for password hashing.

## Project structure (important files)

- `server.js` - App entrypoint, connects to DB, mounts routes and starts the server.
- `config/dbConnection.js` - Mongoose connection helper.
- `routes/` - `userRoutes.js`, `contactRoutes.js`.
- `controllers/` - `userController.js`, `contactController.js` (business logic).
- `models/` - `userModel.js`, `contactModel.js` (Mongoose schemas).
- `middleware/` - `validateTokenHandler.js`, `errorHandler.js`.

## Requirements

- Node.js (14+ recommended)
- MongoDB connection (Atlas or local)

## Environment variables (.env)

Create a `.env` file in the project root with the following variables:

```
CONNECTION_STRING=<your-mongodb-connection-string>
ACCESS_TOKEN_SECRET=<a-random-secret-string>
PORT=5000
```

Do NOT commit secrets to source control. Redact them when taking screenshots.

## Install and run (PowerShell)

```powershell
# install
npm install

# run in development with nodemon
npm run dev

# or run directly
npm start
```

You should see console messages like:

- `Database connected: <host> <db>`
- `Server is running on http://localhost:5000`

## Postman / Thunder Client

A ready-to-import Postman collection is included as `postman_collection.json` in the project root. Import it into Postman or Thunder Client and set the `baseUrl` environment variable if needed.

Workflow to test endpoints:

1. Register a user
   - POST `/api/users/register` with `{username, email, password}`
2. Login
   - POST `/api/users/login` with `{email, password}`
   - Copy the returned `accessToken` and set it to the `accessToken` environment variable
3. Use the Contacts endpoints (all require the `Authorization: Bearer <token>` header)
   - GET `/api/contacts` - list contacts for the authenticated user
   - POST `/api/contacts` - create a contact `{name, email, phone}`
   - GET `/api/contacts/:id`, PUT `/api/contacts/:id`, DELETE `/api/contacts/:id`

### Using the collection

- Import `postman_collection.json` into Postman or Thunder Client.
- After successful login, set the `accessToken` variable in the environment to the returned JWT.
- The collection uses the variable `{{baseUrl}}` (defaults to `http://localhost:5000`).

## Suggested screenshots for a report

1. Login request & response (showing returned `accessToken`) — demonstrates authentication.
2. Authenticated `POST /api/contacts` request & response — demonstrates creating a protected resource.
3. `GET /api/contacts` showing returned contacts — demonstrates retrieval & ownership.
4. Server console showing database connected and server running messages.

Remember to redact the actual `CONNECTION_STRING` and `ACCESS_TOKEN_SECRET`, and avoid pasting sensitive tokens into public documents.

## Notes and possible improvements

- Add validation (e.g., `express-validator`) for stronger request checking.
- Consider refresh tokens or longer token lifetimes in a real app.
- Add tests and CI for stability.

---

Happy testing — import the collection and try the login → create contact → list contacts flow.