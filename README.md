# we-node-project

A structured Node.js + Express REST API project.

## 📁 Project Structure

```
node project/
├── index.js                  # Entry point
├── package.json
├── .env                      # Environment variables
├── .gitignore
├── routes/
│   ├── home.js               # GET /
│   └── users.js              # CRUD /users
└── controllers/
    └── userController.js     # User business logic
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run in development mode (with auto-restart)
npm run dev

# Run in production
npm start
```

## 📡 API Endpoints

| Method | Endpoint     | Description         |
|--------|-------------|---------------------|
| GET    | `/`          | Welcome message     |
| GET    | `/users`     | Get all users       |
| GET    | `/users/:id` | Get user by ID      |
| POST   | `/users`     | Create a new user   |
| PUT    | `/users/:id` | Update a user       |
| DELETE | `/users/:id` | Delete a user       |
