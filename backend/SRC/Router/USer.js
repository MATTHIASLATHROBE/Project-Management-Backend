const Express = require('express');
const Router = Express.Router();
const { createUser, loginUser, logout, getUsers, getUser,deleteUser, updateUser} = require('../Controller/USer');
const getProjectByUser= require('../Controller/Project').getProjectByUser;
const AuthRoute = require('../Middleware/JWT_Auth');

//Create and Delete User 
Router.post('/signup', createUser);
Router.delete('/signout/:id',AuthRoute.VerifyToken, deleteUser);

//Login and Logout User
Router.post('/login', loginUser);
Router.post('/logout', logout);

//Get Users and User Profile
Router.get('/profile/:id', AuthRoute.VerifyToken,getUser);
Router.get('/get',AuthRoute.VerifyToken,AuthRoute.allowRoles('Admin'), getUsers);

//Update User and User Role
Router.put('/updateUser/:id',AuthRoute.VerifyToken, updateUser);

//Get Project by User ID (Created_By or Team_Members)
Router.get('/project', AuthRoute.VerifyToken, getProjectByUser);

module.exports = Router; 