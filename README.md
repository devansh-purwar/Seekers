# Seekers

A roommate-finding and room-sharing platform. Users can list rooms, create profiles, search for roommates, and connect with potential housemates.

## Tech Stack

- **Backend:** Node.js, Express 4
- **Database:** MongoDB with Mongoose ODM
- **Templating:** EJS + ejs-mate
- **Auth:** Passport.js (local strategy) with session-based auth
- **File Uploads:** Multer + Cloudinary
- **Maps:** Mapbox GL JS + Mapbox Geocoding API
- **Validation:** Joi with HTML sanitization
- **Security:** Helmet, express-rate-limit, express-mongo-sanitize

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (v5+) running locally, or use Docker

### Setup

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd Seekers
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```

4. Fill in your `.env` values (Cloudinary, Mapbox, etc.)

5. Start MongoDB (option A: local install, option B: Docker):

   ```bash
   # Option B: Docker
   docker compose up -d
   ```

6. Run the app:

   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

7. Open [http://localhost:8000](http://localhost:8000)

## Project Structure

```
Seekers/
├── app.js              # Express entry point
├── cloudinary/          # Cloudinary storage config
├── controllers/         # Route handlers (rooms, users, userprofiles, mail)
├── middleware.js         # Auth, validation, ownership middleware
├── models/              # Mongoose models (Room, User, UserProfile)
├── public/              # Static assets (CSS, JS, media)
├── routes/              # Express route definitions
├── schemas.js           # Joi validation schemas
├── seeds/               # Database seed script
├── utils/               # ExpressError, catchAsync helpers
└── views/               # EJS templates
```

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm start`      | Start the production server        |
| `npm run dev`    | Start with nodemon (auto-reload)   |
| `npm run lint`   | Run ESLint                         |
| `npm run format` | Format code with Prettier          |
| `npm test`       | Run tests                          |
