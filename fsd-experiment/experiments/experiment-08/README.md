# Experiment 08: MongoDB CRUD Operations

## Aim
To perform CRUD operations on student records using the MongoDB Node.js Driver.

## Technologies Used
- Node.js
- MongoDB
- MongoDB Node.js Driver
- dotenv

## Database Details
- Database Name: studentDB
- Collection Name: students

## Operations Performed
1. Inserted five student records using insertMany().
2. Retrieved students older than 20 using find() and $gt.
3. Updated Aman's age using updateOne() and $set.
4. Deleted Neha's record using deleteOne().
5. Retrieved the final student records.

## Testing
- Successfully connected to MongoDB.
- Inserted five sample student records.
- Retrieved three students older than 20.
- Updated Aman's age from 19 to 20.
- Deleted Neha's record successfully.
- Final collection contained four student records.

## Result
Successfully performed MongoDB insert, read, update and delete operations using the Node.js MongoDB driver.
