const express = require('express');
const router = express.Router();
const { ensureAuthenticated, forwardAuthenticated } = require('../config/auth');

// Resources
router.get('/', ensureAuthenticated, (req, res) => {
  const service = req.query.service || "hospice"
  const zipcode = req.query.zipcode || "02118"
  return res.render('resources', {
    layout: false,
    page: "resources",
    user: req.user,
    service: service,
    zipcode: zipcode,
    mapKey: process.env.GOOGLE_API_KEY
  })
}
);

module.exports = router;