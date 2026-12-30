# Assignment 05: Student Management MongoDB API

## Aim
To develop a Student Management REST API using Node.js, Express.js and MongoDB with Mongoose.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv

## Features
1. Add a new student.
2. Retrieve all student records.
3. Retrieve a student using their ID.
4. Filter students using minimum age.
5. Update student details.
6. Delete student records.
7. Validate student data.
8. Prevent duplicate email addresses.

## API Endpoints
1. POST /students - Add a new student.
2. GET /students - Retrieve all students.
3. GET /students?minAge=21 - Filter students by minimum age.
4. GET /students/:id - Retrieve a student by ID.
5. PUT /students/:id - Update student details.
6. DELETE /students/:id - Delete a student.

## Testing
- Connected the application to MongoDB successfully.
- Retrieved the existing student records.
- Added a new student named Parth Dewal.
- Retrieved the student using the generated MongoDB ID.
- Tested the minimum age filter.
- Updated the student's age and course.
- Deleted the test student successfully.
- Verified the final student collection.

## Result
Successfully developed and tested a Student Management REST API using Express.js and MongoDB supporting CRUD operations and student data validation.