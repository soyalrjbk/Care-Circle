const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');
const TaskController = require("../controllers/task");

router.get("/", ensureAuthenticated, TaskController.getTasks);
router.post("/", ensureAuthenticated, TaskController.createTask);
router.put("/complete/:id", ensureAuthenticated, TaskController.completeTask);
router.delete("/delete/:id", ensureAuthenticated, TaskController.deleteTask);
router.get("/edit/:id", ensureAuthenticated, TaskController.getEditTask);
router.put("/edit/:id", ensureAuthenticated, TaskController.editTask);

module.exports = router;
