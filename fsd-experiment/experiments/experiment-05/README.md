# Experiment 05: REST API with MongoDB

## Aim
To develop a REST API using Node.js Express and MongoDB for performing CRUD operations on student records.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Database
Database Name: studentDB
Collection Name: students

## CRUD Operations
1. GET - Retrieve all student records.
2. POST - Add a new student.
3. PUT - Update an existing student.
4. DELETE - Remove a student record.

## Testing
All four CRUD operations were tested successfully using cURL.

- GET returned an empty array initially.
- POST successfully inserted a student record.
- PUT successfully updated the student's age and course.
- DELETE successfully removed the student record.
- Final GET returned an empty array.

## Result
Successfully developed and tested a MongoDB-connected REST API supporting all four CRUD operations.