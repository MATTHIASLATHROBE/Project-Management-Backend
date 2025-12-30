const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    Name:{ type: String, required: true  },
    Description:{ type: String, required: true  },
    Status: { type: String, enum:['In Progress', 'Completed', 'On Hold','Pending'], default: 'Pending'},
    Priority: { type: String, enum:['Low', 'Medium', 'High'], default: 'Medium', required: true },
    Category: { type: String, required: true  },
    Created_By: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true  },
    Project_Manager:{ type: mongoose.Schema.Types.ObjectId, ref: 'User'  },
    Team_Members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User'  }],
    Started: { type: Date },
    deadline: { type: Date  },
    Note: { type: String  }
});


const Project = mongoose.model('Project', ProjectSchema);
module.exports = Project;   