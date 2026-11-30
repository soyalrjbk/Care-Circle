const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');

// Resources
router.get('/', ensureAuthenticated, (req, res) =>
  res.render('resources', {
    layout: false,
    page: "resources",
    user: req.user
  })
);

module.exports = router;