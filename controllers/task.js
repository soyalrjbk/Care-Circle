const Task = require("../models/Task");
const Circle = require("../models/Circle");

module.exports = {
    getTasks: async (req, res) => {
        try {
            const circle = await Circle.findOne({ circleMembers: req.user.id });
            if (!circle) {
                console.log("Circle not found!");
                return res.redirect("/dashboard")
            }
            const tasks = await Task.find({ team: circle.id });
            res.render('tasks', { layout: false, page: "tasks", user: req.user, tasks })

        }
        catch (err) {
            console.log(err);
        }
    },

    createTask: async (req, res) => {
        try {

            const circle = await Circle.findOne({ circleMembers: req.user.id });
            if (!circle) {
                console.log("Circle not found!");
                return res.redirect("/dashboard")
            }
            await Task.create({
                title: req.body.title,
                createdBy: req.user.id,
                assignedTo: req.user.id,
                dueDate: req.body.dueDate,
                team: circle.id,
            });
            console.log("Task has been created!");
            res.redirect("/tasks");
        } catch (err) {
            console.log(err);
        }
    },

    completeTask: async (req, res) => {
        try {
            await Task.findOneAndUpdate(
                { _id: req.params.id },
                {
                    $set: { isItCompleted: true, completedBy: req.user.id, completedAt: new Date() },
                }
            );
            console.log("Task is completed");
            res.redirect(`/tasks`);
        } catch (err) {
            console.log(err);
        }
    },

    getEditTask: async (req, res) => {
        try {
            const task = await Task.findById(req.params.id);
            res.render("edit", { layout: false, page: "tasks", user: req.user, task })
        }
        catch (err) {
            console.log(err);
        }
    },

    editTask: async (req, res) => {
        try {
            await Task.findOneAndUpdate(
                { _id: req.params.id },
                {
                    $set: { title: req.body.title, dueDate: req.body.dueDate },
                }
            );
            console.log("Task is Edited");
            res.redirect(`/tasks`);
        } catch (err) {
            console.log(err);
        }
    },

    deleteTask: async (req, res) => {
        try {
            // Delete task from db
            await Task.deleteOne({ _id: req.params.id });
            console.log("Deleted Task");
            res.redirect("/tasks");
        } catch (err) {
            console.log(err);
            res.redirect("/tasks");
        }
    },

    getDashboard: async (req, res) => {
        try {
            const circle = await Circle.findOne({ circleMembers: req.user.id });

            if (!circle) {
                console.log("Circle not found!");
                return res.render('dashboard', { layout: false, page: "dashboard", user: req.user, tasks: [], openTasks: [], recentTasks: [], upcomingTasks: [], dueToday: [] })
            }

            const dayStart = new Date();
            dayStart.setUTCHours(0, 0, 0, 0);
            const dayEnd = new Date();
            dayEnd.setUTCHours(24, 0, 0, 0);
            const dueToday = await Task.find({ team: circle.id, isItCompleted: false, dueDate: { $gte: dayStart, $lt: dayEnd } });

            const tasks = await Task.find({ team: circle.id });
            const openTasks = await Task.find({ team: circle.id, isItCompleted: false }).sort({ dueDate: 1 });
            const recentTasks = await Task.find({ team: circle.id, isItCompleted: true }).sort({ completedAt: -1 }).limit(5).populate("completedBy");
            const upcomingTasks = await Task.find({ team: circle.id, isItCompleted: false, dueDate: { $gte: dayStart } }).sort ({ dueDate: 1}).limit(3);

            res.render('dashboard', { layout: false, page: "dashboard", user: req.user, tasks, openTasks, recentTasks, upcomingTasks, dueToday })

        }
        catch (err) {
            console.log(err);
        }
    },
};