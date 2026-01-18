# Assignment 3: CRUD API with MongoDB

Evolved backend from local JSON storage (Assignment 1) to a full MongoDB database.  
Built a RESTful CRUD API based on the Final Project topic: **Products** (e-commerce example).

## Project Overview

- **Primary Entity**: Product  
  Required fields: `name` (string), `price` (number), `description` (string)  
  Automatic timestamps: `createdAt`, `updatedAt`

- **Secondary Entity** (recommended): Review  
  Fields: `text`, `rating` (1–5), reference to Product via `ObjectId`

- Replaced `data.json` with local MongoDB database  
- Full validation using Mongoose schemas  
- Proper HTTP status codes & error handling  
- Basic full-stack frontend (HTML + JavaScript)

## Features Implemented

- All required CRUD operations for `/products`
- Additional CRUD for `/reviews` (relationship management)
- Data persistence in MongoDB
- Input validation (required fields, min/max values)
- Status codes: 201 Created, 200 OK, 400 Bad Request, 404 Not Found, 500 Server Error
- Simple interface to view list and add new products

## Tech Stack

- Node.js + Express
- Mongoose (ODM for MongoDB)
- MongoDB (local instance)
- HTML + Vanilla JavaScript (frontend)

## Project Structure
Assignment3_back/
├── app.js                  # Main server file + DB connection
├── models/
│   ├── Product.js
│   └── Review.js
├── routes/
│   ├── products.js
│   └── reviews.js
├── public/                 # or frontend/
│   └── index.html          # Simple frontend interface
├── screenshots/            # Proof images
├── package.json
└── README.md
text## How to Run

1. Make sure MongoDB is running locally (`mongod`)
2. Install dependencies:
   ```bash
   npm install

Start the server:Bashnode app.js
Open in browser:
http://localhost:3000

API base URL: http://localhost:3000
API Endpoints
Products


  Server running and connected to MongoDB
  
Server console: Connected to MongoDB


  MongoDB Compass - Products collection
  
MongoDB Compass: Data persistence with timestamps


  Frontend interface
  
Simple frontend: List of products + add form


  Postman POST request
  
Postman: Successful POST (201 Created)


  Postman 404 example
  
Postman: Error handling (404 Not Found)



Assignment completed according to requirements (CRUD, validation, timestamps, error handling, frontend).