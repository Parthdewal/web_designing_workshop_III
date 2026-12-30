const fs = require('fs');

const file = 'student.txt';

// CREATE
fs.writeFileSync(file, 'Name: Parth\nRoll No: 2500320100801');
console.log('File created successfully');

// READ
let data = fs.readFileSync(file, 'utf8');
console.log('\nFile Content:\n' + data);

// UPDATE
fs.appendFileSync(file, '\nCourse: B.Tech CSE');
console.log('\nFile updated successfully');

// READ UPDATED FILE
data = fs.readFileSync(file, 'utf8');
console.log('\nUpdated Content:\n' + data);

// DELETE
fs.unlinkSync(file);
console.log('\nFile deleted successfully');