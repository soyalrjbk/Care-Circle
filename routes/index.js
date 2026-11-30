const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');
const TaskController = require("../controllers/task");

// Welcome Page
router.get('/', forwardAuthenticated, (req, res) => res.render('welcome'));

// Dashboard
router.get("/dashboard", ensureAuthenticated, TaskController.getDashboard);

module.exports = router;
