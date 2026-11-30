const mongoose = require('mongoose');
const { Schema } = mongoose;

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    team: {
        type: Schema.Types.ObjectId,
        ref: "Circle",
        required: true,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    assignedTo: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    dueDate: {
        type: Date,
        required: true,
    },
    isItCompleted: {
        type: Boolean,
        default: false,
    },
    completedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    completedAt: {
        type: Date,
    },
});

const Task = mongoose.model('Task', TaskSchema);

module.exports = Task;
