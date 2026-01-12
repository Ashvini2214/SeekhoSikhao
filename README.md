# Seekho Sikhao Platform

A comprehensive web platform where users exchange skills instead of money.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Real-time**: Socket.io
- **Auth**: JWT + bcrypt

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on default port (27017)

## Setup & Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Variables**
    Ensure `.env` file exists in the root:
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/skillswap
    JWT_SECRET=supersecretkey_change_this_in_production
    BCRYPT_SALT_ROUNDS=10
    ```

3.  **Run the Server**
    ```bash
    npm run dev
    ```

4.  **Access the Application**
    Open [http://localhost:5000](http://localhost:5000) in your browser.

## Features & Usage

1.  **Signup/Login**: Create an account. You start with 3 credits.
2.  **Profile**: Update your bio and availability. Add "Skills Listings" (Skills you teach).
3.  **Search**: Find skills you want to learn. Request a swap from a user.
4.  **Swaps**: Manage incoming/outgoing requests. Accept a request to create a Session.
5.  **Sessions**: View scheduled sessions. Enter the session to Chat in real-time.
6.  **Completion**: Mark session as completed to transfer 1 credit (Time Credit System).
7.  **Admin**: Login as an admin (set `isAdmin: true` in DB) to view/block users at `/admin.html`.

## API Documentation

- **Auth**: `POST /api/auth/signup`, `POST /api/auth/login`
- **Users**: `GET /api/users/profile`, `PUT /api/users/profile`, `GET /api/users/search`
- **Skills**: `POST /api/skills`, `GET /api/skills`, `DELETE /api/skills/:id`
- **Swaps**: `POST /api/swaps`, `GET /api/swaps`, `PUT /api/swaps/:id`
- **Sessions**: `GET /api/sessions`, `POST /api/sessions/:id/complete`
- **Reviews**: `POST /api/reviews`, `GET /api/reviews`
