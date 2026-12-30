
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/student_db')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err.message));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Student Model
const Student = mongoose.model('Student', studentSchema, 'students');

// 1. Insert 5 student records
app.post('/students/insert', async (req, res) => {
    try {
        const students = await Student.insertMany([
            { name: 'Rahul', age: 22, course: 'BCA' },
            { name: 'Priya', age: 19, course: 'BBA' },
            { name: 'Aman', age: 24, course: 'BTech' },
            { name: 'Neha', age: 21, course: 'BCA' },
            { name: 'Rohit', age: 18, course: 'BTech' }
        ]);

        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Find all students older than 20
app.get('/students/older', async (req, res) => {
    try {
        const students = await Student.find({
            age: { $gt: 20 }
        });

        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Update student's age using $set
app.put('/students/update/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: { age: req.body.age } },
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. Delete one student
app.delete('/students/delete/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully',
            student
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Display all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Start server
mongoose.connection.once('open', () => {
    app.listen(5000, () => {
        console.log('Server running on http://localhost:5000');
    });
});