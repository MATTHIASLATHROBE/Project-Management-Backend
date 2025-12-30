const JWT = require('jsonwebtoken');
const User = require('../Model/USer');
const JWT_SECRET = process.env.JWT_SECRET_Key;

const GenerateToken = (user) => {
    const token = JWT.sign({ id: user._id, Role: user.Role }, JWT_SECRET, { expiresIn: '1d' });
    return token;
}

const VerifyToken = (req, res, next) => {
    try{
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).send({ message: "Please Login First" });
        }
        const decoded = JWT.verify(token, JWT_SECRET);
        req.user = decoded;

        next();
    }
    catch (error) {
        res.status(401).send({ message: "Error", error: error.message });
    }
}

const allowRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user||!roles.includes(req.user.Role)) {
            return res.status(403).send({ message: "You are not authorized to access this resource" });}
            next();
    }
}

module.exports = { GenerateToken, VerifyToken , allowRoles };