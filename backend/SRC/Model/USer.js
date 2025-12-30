const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
    Name: { type: String, required: true  },
    Email: { type: String, required: true , unique: true  },
    Password: { type: String, required: true  },
    Role: { type: String, enum:['Admin', 'Developer', 'Client'], default: 'Developer', required: true  }
});

UserSchema.index({Name:1});


UserSchema.pre('save',async function(next){
    const user = this;
    if(!user.isModified('Password')){return next();}
    const hashedPassword = await bcrypt.hash(user.Password, 10);
    user.Password = hashedPassword;
    next();
})

UserSchema.methods.comparePassword = async function(Password) {
    const user = this;
    const compare = await bcrypt.compare(Password, user.Password);
    return compare;
}

const User = mongoose.model('User', UserSchema);
module.exports = User;

