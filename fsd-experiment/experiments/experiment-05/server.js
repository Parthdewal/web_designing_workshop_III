const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String
});

const Student = mongoose.model('Student', studentSchema);

// GET all students
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// POST new student
app.post('/students', async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
});

// PUT update student
app.put('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

// DELETE student
app.delete('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

app.listen(3000, () => {
  console.log('CRUD API running at http://localhost:3000');
});