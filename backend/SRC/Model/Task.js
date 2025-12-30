const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    Title: { type: String, required: true  },
    Description: { type: Object, required: true  },
    Status: { type: String, enum:['In Progress', 'Completed', 'Pending'], default: 'Pending' },
    Assigned_To: { type: mongoose.Schema.Types.ObjectId, ref: 'User'  },
    Assigned_By: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true  },
    Project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true  },
    Due_Date: { type: Date  }
});
const Task = mongoose.model('Task', TaskSchema);
module.exports = Task;