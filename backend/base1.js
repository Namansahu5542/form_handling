import mongoose from 'mongoose';

const formSchema = new mongoose.Schema({
    Name: String,
    FatherName: String,
    MotherName: String,
    Email: { type: String, unique: true },
    Password: String,
    Gender: String,
    ImagePath: String,
    Cotext: String
});

const FormDataModel = mongoose.model('formdata', formSchema);

export default FormDataModel;