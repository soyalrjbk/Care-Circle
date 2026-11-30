const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');
const TeamController = require("../controllers/team");

router.get("/", ensureAuthenticated, TeamController.getTeam);
router.post("/", ensureAuthenticated, TeamController.addMember);

module.exports = router;