const Task = require('../Model/Task');

const createTask = async (req, res) => {
    try{
        const Assigned_By = req.user.id;

        const { Title, Description, Status, Assigned_To, Project, Due_Date } = req.body;

        if(!Title || !Description || !Assigned_To || !Project){
            return res.status(400).send({ message: 'Title, Description, Project are required' });}

        if(req.user.Role !== 'Admin'){
            return res.status(403).send({msg: 'You are not authorized to create a task'});
        }
        if(Status && !['In Progress', 'Completed', 'Pending'].includes(Status)){
            return res.status(400).send({ message: 'Invalid Status value' });
        }
        const task = new Task({ Title, Description, Status, Assigned_To, Assigned_By, Project, Due_Date, });
        await task.save();
        return res.status(201).send({ message: 'Task created successfully', task });
    }
    catch(error){
        res.status(500).send({ message: 'Error creating task', error: error.message });
    }
}
const getTasks = async (req, res) => {
    try{
        const tasks = await Task.find().populate('Assigned_To', '-_id Name').populate('Assigned_By', '-_id Name').populate('Project', '-_id Name Status');
        return res.status(200).send({ message: 'Tasks retrieved successfully', tasks });
    }
    catch(error){
        res.status(500).send({ message: 'Error retrieving tasks', error: error.message });
    }
}
const getTask = async (req, res) => {
    try{
        const id = req.params.id;

        if(!id){return res.status(400).send({message: "ID is required"});}

        const task = await Task.findById(id).populate('Assigned_To', '-_id Name').populate('Assigned_By', '-_id Name').populate('Project', '-_id Name Status');
        if(!task){return res.status(404).send({message: "Task not found"});}

        return res.status(200).send({ message: 'Task retrieved successfully', task });
    }
    catch{
        res.status(500).send({ message: 'Error retrieving task', error: error.message });
    }
}

const updateTask = async (req, res) =>{
    try{
        const { Title, Description, Status, Assigned_To, Project, Due_Date, } = req.body;
        const id = req.params.id;

        if(!id){return res.status(400).send({message: "ID is required"});}

        const task = await Task.findById(id);
        if(!task){return res.status(404).send({message: "Task not found"});}

        if(req.user.id !== task.Assigned_To && req.user.Role !== 'Admin'){
        return res.status(403).send({msg: 'You are not authorized to update this user'});}

        if(Title){task.Title = Title;}
        if(Description){task.Description = Description;}
        if(Assigned_To){task.Assigned_To = Assigned_To;}
        if(Project){task.Project = Project;}
        if(Due_Date){task.Due_Date = Due_Date;}

        if(Status){
            if(req.user.id.toString() !== task.Assigned_To.toString()){ return res.status(403).send({msg: 'You are not authorized to update the status of this task'});}
            task.Status = Status;
        }
        const updateTask = await task.save();

        

        res.status(200).send({ message: 'Task updated successfully', task: updateTask });
    }
    catch(error){
        res.status(500).send({ message: 'Error updating task', error: error.message });
    }
}

const deleteTask = async (req, res) => {
    try{
        const id = req.params.id;
        if(!id){return res.status(400).send({message: "ID is required"});}

        if(req.user.Role !== 'Admin'){
            return res.status(403).send({msg: 'You are not authorized to delete this task'});}

        const task = await Task.findById(id);
        if(!task){return res.status(404).send({message: "Task not found"});}
        await Task.findByIdAndDelete(id);
        res.status(200).send({ message: 'Task deleted successfully' });
    }
    catch{
        res.status(500).send({ message: 'Error deleting task', error: error.message });
    }
}

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };