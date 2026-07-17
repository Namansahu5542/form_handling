import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';
import multer from 'multer';
import FormDataModel from './base1.js';

const app = express();
const port = 3000;
const uploadDir = path.join(process.cwd(), 'upload');

fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({ dest: uploadDir });

mongoose.connect('mongodb://127.0.0.1:27017/form_handling').catch((error) => {
    console.error('MongoDB connection error:', error.message);
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options(/(.*)/, cors(), (req, res) => {
    res.sendStatus(204);
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post('/submit', upload.single('image'), async (req, res) => {
    try {
        const { Name, mail, fname, mname, pass, gender, complain } = req.body;
        const imagePath = req.file ? req.file.filename : '';

        const newUser = new FormDataModel({
            Name,
            FatherName: fname,
            MotherName: mname,
            Email: mail,
            Password: pass,
            Gender: gender,
            ImagePath: imagePath,
            Cotext: complain
        });

        await newUser.save();

        res.json({ success: true, message: 'Form received!' });
    } catch (error) {
        console.error('Error saving form:', error);
        res.status(500).json({ success: false, message: 'Failed to save form' });
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});