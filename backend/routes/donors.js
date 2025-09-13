const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');

router.post('/', async (req, res) => {
  const donor = new Donor(req.body);
  await donor.save();
  res.json(donor);
});

router.get('/', async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
});

router.get('/search/:group', async (req, res) => {
  const donors = await Donor.find({ bloodGroup: req.params.group.toUpperCase() });
  res.json(donors);
});

module.exports = router;
