# RESTful API for Blog App

A robust RESTful API backend for a Blog application, built using **Node.js**, **Express**, and **SQLite**. This project demonstrates core backend web development concepts, including handling HTTP requests, performing CRUD operations, and managing a database.

Additionally, a sleek frontend interface is included to visualize the API in action without needing to use Postman manually!

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete blog posts.
- **SQLite Database**: Lightweight, zero-configuration local database to store posts persistently.
- **RESTful Principles**: Clean API architecture utilizing standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).
- **Included Frontend**: A beautiful dark-mode UI that consumes the API to demonstrate how a client interacts with the backend.

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (via `sqlite3` driver)
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Testing Tools**: Postman / cURL

## 🛣️ API Endpoints

The API is served under the `/api/posts` path.

| Method | Endpoint | Description | Expected Body |
|--------|----------------------|---------------------------------------|----------------------------------------------|
| `GET`  | `/api/posts`         | Fetch all blog posts | *None* |
| `GET`  | `/api/posts/:id`     | Fetch a specific blog post by its ID | *None* |
| `POST` | `/api/posts`         | Create a new blog post | `{ "title": "...", "content": "...", "author": "..." }` |
| `PUT`  | `/api/posts/:id`     | Update an existing blog post | `{ "title": "...", "content": "...", "author": "..." }` |
| `DELETE`| `/api/posts/:id`    | Delete a specific blog post by its ID | *None* |

## 💻 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/PrajaKaran/RESTful-API-Blog-App.git
   cd RESTful-API-Blog-App
   ```

2. **Install dependencies**:
   Make sure you have [Node.js](https://nodejs.org/) installed, then run:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   node server.js
   ```

4. **Access the Application**:
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to see the frontend UI.
   You can also test the raw JSON API endpoints via `http://localhost:3000/api/posts`.

## 📚 Concepts Learned

- Structuring a Node/Express server from scratch.
- Connecting and executing SQL queries in an Express route.
- Understanding the Request/Response cycle.
- Fetching data asynchronously using the `fetch` API in JavaScript.
