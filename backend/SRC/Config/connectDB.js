require('dotenv').config();
const mongoose = require('mongoose');

const port = process.env.PORT || 9000;
const connectDB = async (app) => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('Connected to MongoDB');
            app.listen(port, () => {
                console.log(`Server is running on http://localhost:${port}`);
            });
        })
        .catch((error) => {
            console.error('Error connecting to MongoDB:', error);
        });
    }
    catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}
module.exports = connectDB;