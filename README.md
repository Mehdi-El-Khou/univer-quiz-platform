# Univer – Online learning platform for students and teachers

Work in progress. Web application with a React front end, a Node.js / Express API and a MySQL database.

## What is implemented
- Login form (React) calling the API.
- `POST /login` route (Express) that checks the credentials in the `users` table of the `univerdb` MySQL database and returns the user's role.
- Role-based routing: students and teachers each get their own page (`Etud` and `Prof`), which are still placeholders.

## Run
```bash
# API (port 5000) - needs a local MySQL database named univerdb with a users table (username, password, role)
npm install express cors mysql   # back-end dependencies, not listed in package.json yet
node backend/server.js

# Front end (port 3000)
npm install
npm start
```

The goal of the project is an online quiz platform (multiple-choice questions, teacher and student spaces). Quiz management is not implemented yet.
