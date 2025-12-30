const Project = require('../Model/Project');
const User = require('../Model/USer');
const Task = require('../Model/Task');


const createProject = async (req, res) => {
    try{
        const Created_By = req.user.id;
        const { Name, Description,Status, Priority, Category,Project_Manager, Team_Members, Started, deadline, Note } = req.body;

        const manager = await User.findById(Project_Manager);

        if(req.user.Role !== 'Admin'){
            return res.status(403).send({msg: 'You are not authorized to create a project'});}

        if (!manager) {
            return res.status(400).send({ message: 'Project Manager not found' });
        }

        if (manager.Role !== 'Admin'){
            return res.status(400).send({ message: 'Project Manager must be an Admin' });}

        if (!Name || !Description || !Project_Manager || !Status ) {
            return res.status(400).send({ message: 'Name, Description, Project Manager and Status and Created By are required' });}


        const newProject = new Project({ Name, Description,Status, Priority, Category, Created_By,Project_Manager, Team_Members, Started, deadline, Note });
        await newProject.save();
        
        res.status(201).send({ message: 'Project created successfully', project: newProject });
    }
    catch (error){
        res.status(500).send({ message: 'Error creating project', error: error.message });
    }
}
const getProjects = async (req, res) => {
    try{
        const search = req.query.search
        let query = {};
        if (search) {
            query = {
                ...query,
                $or:[ 
                    {Name: { $regex: search, $options: 'i' }},
                    {Category: { $regex: search, $options: 'i'}},
                    {Status: { $regex: search, $options: 'i' }}
                ]
            };
        }
        const projects = await Project.find({search}).populate('Created_By', '-_id Name').populate('Project_Manager', '-_id Name Role').populate('Team_Members', '-_id Name Role');
        if(projects.length === 0){
            return res.status(404).send({ message: 'No projects found' }); }
        res.status(200).send({ message: 'Projects fetched successfully', projects: projects });
    }
    catch (error){
        res.status(500).send({ message: 'Error fetching projects', error: error.message });
        console.log(error);
    }
}
const getProject = async (req, res, next) => {
    try{
        const id = req.params.id;
        if(!id){
            return res.status(400).send({message: "ID is required"});}
        const task = await Task.find({Project: id});

        const project = await Project.findById(id).populate('Created_By', '-_id Name').populate('Project_Manager', '-_id Name Role').populate('Team_Members', '-_id Name Role')
        if(!project || project.length === 0){ return res.status(404).send({message: "Project don`t exist"});}
        if(task.length > 0){
            res.status(200).send({ message: 'Project fetched successfully', project: project, Tasks: task});
        }else{
            res.status(200).send({ message: 'Project fetched successfully ', project: project , 'tasks': 'No tasks has been added to this project'});
        }
    }
    catch (error){  
        res.status(500).send({ message: 'Error fetching project', error: error.message });
    }
}
const updateProject = async (req, res) => {
    try{
        const id = req.params.id;

        const project = await Project.findById(id);
        if(!project){ return res.status(404).send({message: "Project don`t exist"});}

        const body = { Name, Description, Status, Priority, Category, Project_Manager, Team_Members ,Started, deadline, Note } =req.body;
        const updateProject = await Project.findByIdAndUpdate(id, body, { new: true }).populate('Created_By', '-_id Name').populate('Project_Manager', '-_id Name Role').populate('Team_Members', '-_id Name Role');
        res.status(200).send({ message: 'Project updated successfully', project: updateProject });
    }
        
    catch (error){
        res.status(500).send({ message: 'Error updating project', error: error.message });
}
}
const deleteProject = async (req, res) => {
    try{
        const id = req.params.id;
        if(req.user.Role !== 'Admin'){
            return res.status(403).send({msg: 'You are not authorized to delete this project'});}
        const project = await Project.findById(id);
        if(!project){ return res.status(404).send({message: "Project don`t exist"});}

        await Project.findByIdAndDelete(id);
        res.status(200).send({ message: 'Project deleted successfully' });
    }
    catch (error){
        res.status(500).send({ message: 'Error deleting project', error: error.message });
    }
}
//Get a project by User ID (Created_By or Team_Members)
const getProjectByUser = async (req, res) => {
    try{
        const userId = req.user.id;
        if(!userId){
            return res.status(400).send({ message: 'User ID is required' });
        }
        console.log("User ID:", userId); // Debugging line

        const project = await Project.find({
            $or: [
            { Created_By: userId },
            { Project_Manager: userId },
            { Team_Members: userId }
            ]
        }).populate("Created_By Project_Manager Team_Members", "Name Role -_id");

        if (!project) {
            return res.status(404).send({ message: 'No project found for this user' });
        }

        res.status(200).send({ message: 'Project fetched successfully', project: project });
    }
    catch (error){
        res.status(500).send({ message: 'Error fetching project by user', error: error.message });
    }
}


module.exports = { createProject, getProjects , getProject, updateProject, deleteProject, getProjectByUser };