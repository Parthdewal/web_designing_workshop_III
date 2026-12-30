# Experiment 09: Student REST API with MongoDB

## Aim
To develop a REST API using Node.js Express and MongoDB for managing student records.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- REST API

## Database Details
- Database Name: studentDB
- Collection Name: students
- Port: 3002

## API Endpoints
1. POST /students - Add a new student.
2. GET /students - Retrieve all students.
3. GET /students/:id - Retrieve a student by ID.
4. GET /students?minAge=21 - Filter students by minimum age.
5. PUT /students/:id - Update student details.
6. DELETE /students/:id - Delete a student.

## Testing
- Successfully connected the application to MongoDB.
- Inserted a student record using POST.
- Retrieved all student records using GET.
- Retrieved an individual student using their ID.
- Filtered students with a minimum age of 21.
- Updated the student's age and course using PUT.
- Deleted the student record using DELETE.
- Final GET request confirmed that the deleted record was no longer present.

## Result
Successfully developed and tested a MongoDB-connected Student REST API supporting CRUD operations and age-based filtering.