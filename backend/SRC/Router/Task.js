const express = require('express');
const Router = express.Router();
const Task = require('../Controller/Task');
const AuthRoute = require('../Middleware/JWT_Auth');

Router.post('/create',AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'), Task.createTask);

Router.get('/',AuthRoute.VerifyToken, Task.getTasks);
Router.get('/:id',AuthRoute.VerifyToken, Task.getTask);
Router.put('/update/:id',AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'),Task.updateTask);
Router.delete('/delete/:id',AuthRoute.VerifyToken,AuthRoute.allowRoles('Admin'), Task.deleteTask);

module.exports = Router;