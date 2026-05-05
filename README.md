 # **Library Management System API**
    A backend API for managing a school library system.
built with Node.js, Express, and MongoDB using MVC pattern

 ## Features
 . Manage books,authors, Students, and library Attendants
 . Borrow and Return logic
 . Data validation sto prevent incorrect operations
 . MongoDB database integration

  ### Step Setups
  1. Clone the repository
  git clone https://github.com/your-use  cd libray-system-api
  2. Install dependencies
  npm install
  3. Create a .env file
  Add the following:
  MONGO_URL=mongodb://localhost:27017/libraryDB
  PORT=2020
  4. Start the server
  npm run dev
  server will run on: https://localhost2020

    #### API Documentation
    **Books**
    . Get/books -- get all books
    . Get/books/ -- get a single book
    . Post/books -- create a book
    . Put/books/ -- update a book
    . Delete/books/ -- delete a book
API COLLECTION INCLUDED IN FOLDER
Notes: A book cannot be borrowed twice until returned

O.PAUL
Developed as a part of backend development assignment 
SIR, sorr for late submission