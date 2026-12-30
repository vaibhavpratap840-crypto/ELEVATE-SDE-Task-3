# CredVault - Backend API & Database (ELEVATE SDE Task 3)

Backend REST API and database for **CredVault**, a digital certificate issuing and verification platform. Built to support certificate requests, application tracking, public certificate verification, and JWT-protected admin workflows for approving/rejecting applications and revoking certificates.

## Tech Stack

- **Backend Technology:** Node.js with Express.js
- **Database:** SQLite (`sqlite3`)
- **Authentication & Security:** JWT (`jsonwebtoken`) + Password Hashing (`bcryptjs`)
- **CORS & Config:** `cors`, `dotenv`

## Database Schema

1. **Applications**: `applicationId` (PK), `name`, `phone`, `gender`, `city`, `state`, `status` (`Pending` | `Approved` | `Rejected`), `rejectionReason`, `submittedAt`
2. **Certificates**: `certificateId` (PK), `applicationId` (FK, UNIQUE), `issuedOn`, `status` (`Valid` | `Revoked`)
3. **Admins**: `id` (PK), `username` (UNIQUE), `password` (bcrypt hashed)

> On first startup, the server automatically creates the SQLite database (`credvault.db`), initializes all tables, and seeds a default admin account (`username: admin`, `password: admin`).

## Project Structure

```text
ELEVATE-SDE-Task-3/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   └── publicController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   └── publicRoutes.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup & Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/vaibhavpratap840-crypto/ELEVATE-SDE-Task-3.git
   cd ELEVATE-SDE-Task-3
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Copy `.env.example` to `.env` and customize `PORT` or `JWT_SECRET`.
4. Start the server:
   ```bash
   npm start
   ```
   The API will run at `http://localhost:5000`.

## API Endpoints

### Public / Citizen Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/applications` | Submit a new certificate request (`name`, `phone`, `gender`, `city`, `state`) |
| `GET` | `/api/applications/track/:applicationId` | Track an application by ID (`200` details or `404` not found) |
| `GET` | `/api/certificates/verify/:certificateId` | Verify an issued certificate by ID (`200` details or `404` not found) |

### Admin Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Public | Authenticate admin (`username`, `password`) and return JWT token |
| `GET` | `/api/admin/applications` | Bearer Token | List all certificate applications |
| `PATCH` | `/api/admin/applications/:applicationId/approve` | Bearer Token | Approve a pending application and generate a new `Valid` certificate |
| `PATCH` | `/api/admin/applications/:applicationId/reject` | Bearer Token | Reject a pending application (optional `{ "reason": "..." }` body) |
| `GET` | `/api/admin/certificates` | Bearer Token | List all issued certificates |
| `PATCH` / `GET` | `/api/admin/certificates/:certificateId/revoke` | Bearer Token | Revoke a certificate (leaves the original application record unchanged) |

## Quick Test with cURL

```bash
# 1. Request a certificate
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","phone":"9876543210","gender":"Male","city":"Lucknow","state":"Uttar Pradesh"}'

# 2. Track application
curl http://localhost:5000/api/applications/track/APP-0001

# 3. Admin login
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'

# 4. Approve application (replace <TOKEN>)
curl -X PATCH http://localhost:5000/api/admin/applications/APP-0001/approve \
  -H "Authorization: Bearer <TOKEN>"

# 5. Verify certificate
curl http://localhost:5000/api/certificates/verify/CERT-0001

# 6. Revoke certificate
curl -X PATCH http://localhost:5000/api/admin/certificates/CERT-0001/revoke \
  -H "Authorization: Bearer <TOKEN>"
```
