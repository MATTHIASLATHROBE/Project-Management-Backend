require('dotenv').config();
const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();

const connectDB = require('./SRC/Config/connectDB');
const userRouter = require('./SRC/Router/USer');
const projectRouter = require('./SRC/Router/Project');
const TaskRouter = require('./SRC/Router/Task');

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/user', userRouter);
app.use('/project', projectRouter);
app.use('/task', TaskRouter);

app.get('/', (req, res) => {
    res.send('Welcome to the Project Manager Backend!');
});

connectDB(app);