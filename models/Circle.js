const mongoose = require('mongoose');
const { Schema } = mongoose;

const CircleSchema = new mongoose.Schema({
    lovedOne: {
        type: String,
    },
    careCoordinator: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    circleMembers: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    ]
});

const Circle = mongoose.model('Circle', CircleSchema);

module.exports = Circle;
