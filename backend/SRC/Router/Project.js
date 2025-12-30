const {createProject, getProjects, getProject, updateProject, deleteProject} = require('../Controller/Project');
const Express = require('express');
const Router = Express.Router();
const AuthRoute = require('../Middleware/JWT_Auth');

//Create a project
Router.post('/create', AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'), createProject);

//Get All Projects
Router.get('/', AuthRoute.VerifyToken,getProjects, AuthRoute.allowRoles('Admin'), getProject);
//Get a project by ID
Router.get('/:id', AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'), getProject);
//Update a project
Router.put('/update/:id', AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'), updateProject);
//Delete a project
Router.delete('/delete/:id', AuthRoute.VerifyToken, AuthRoute.allowRoles('Admin'), deleteProject);




module.exports = Router;