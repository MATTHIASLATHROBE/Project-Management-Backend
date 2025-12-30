const User = require('../Model/USer');
const AuthRoute = require('../Middleware/JWT_Auth');


// Register New User
const createUser = async (req, res) => {
    try {
        const { Name, Email, Password} = req.body;

        if (!Name || !Email || !Password) {
            return res.status(400).send({ message: 'Name, Email and Password are required'});
        }
        const exist = await User.findOne({ Email });
        if (exist) {
            return res.status(400).send({ message: 'User already exists' });
        }
        const newUser = new User({ Name, Email, Password});
        await newUser.save();
        res.status(201).send({ message: 'User created successfully', user: newUser });
        
    }
    catch (error) {
        res.status(500).send({ message: 'Error creating user', error: error.message });
    }

}
const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        if(users.length === 0) {
            return res.status(404).send({ message: 'No users found' });}
        
        res.status(200).send({ message: 'Users retrieved successfully', users });

    } catch (error) {res.status(500).send({ message: 'Error retrieving users', error: error.message }) }
}
const getUser = async (req, res) => {
    try{
        const id = req.params.id
        if(!id){return res.status(400).send({message: "ID is required"});}

        if(req.user.id !== id && req.user.Role !== 'Admin'){return res.status(403).send({msg: 'You are not authorized to view this user'});}

        const user = await User.findById(id);
        if(!user){return res.status(404).send({message: "User not found"});}

        res.status(200).send( {message: 'User Profile',user: user});
    }
    catch(error){
        res.status(500).send({message: "Error retrieving user", error: error.message});
    }
}
const updateUser = async (req, res) => {
    try{
    const ID = req.params.id;
    const { Name, Email, Password, Role } = req.body;

    if(req.user.id !== ID && req.user.Role !== 'Admin'){
        return res.status(403).send({msg: 'You are not authorized to update this user'});}

    const user = await User.findById(ID);
    if (!user)
        return res.status(404).json({ message: "User not found" });

    // Update fields manually (safe)
    if (Name) user.Name = Name;
    if (Email) user.Email = Email;
    if (Password) user.Password =Password;
    if (Role){
        if(req.user.Role !== 'Admin'){
            return res.status(403).send({msg: 'Only Admin can update user role'});}
        user.Role = Role;
    }
    const updatedUser = await user.save();

    res.status(200).json({
        message: "User updated successfully",
        user: updatedUser
    });
} catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
}
};
    const deleteUser = async(req, res) => {
    try{
        const ID = req.params.id;

        if(!ID){return res.status(400).json({message: "ID is required"});}

        if(req.user.Role !== 'Admin' && req.user.id !== ID){return res.status(403).send({msg: 'You are not authorized to delete this user'});}
        const user = await User.findByIdAndDelete(ID);
        if(!user){return res.status(404).send({message: "User not found"});}

        res.status(200).send( {message: 'User Deleted Successfully'});
    }
    catch(error){
        res.status(500).send({message: "Error deleting user", error: error.message});
    }
}
const loginUser = async (req, res) => {
    try {
        const { Email, Password } = req.body;
        if (!Email || !Password) {return res.status(400).send({ message: 'Email and Password are required' });}

        const user = await User.findOne({ Email });
        if (!user) {return res.status(400).json({ message: 'User not found' });}

        const isMatch = await user.comparePassword(Password);
        if (!isMatch) {return res.status(400).send({ message: 'Invalid Password' });}

        const token = AuthRoute.GenerateToken(user);

        res.cookie('token', token,{
            httpOnly: true, 
            secure: true, 
            sameSite: true
        });
        res.status(200).send({ message: 'Login successful', token: token});
    }   
    catch (error) {res.status(500).send({ message: 'Error logging in', error: error.message });}
}
const logout = async(req, res) => {
    // Invalidate the token on the client side by removing it
    try {
        res.clearCookie('token',{
            httpOnly: true, 
            secure: true, 
            sameSite: true
        });;
        res.status(200).send({ message: "User logged out successfully" });
        
    } catch (error) {
        res.status(500).send({ message: "Logout Error" }); 
    }  
}



module.exports = { createUser, loginUser, logout, getUsers, getUser,updateUser,deleteUser };