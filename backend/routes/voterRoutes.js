const express = require('express');
const router = express.Router();
const Voter = require('../model/VoterModel');

router.post('/register', async (req, res) => {
  try {
    const newVoter = new Voter(req.body);
    await newVoter.save();
    res.status(201).send('Voter registered.');
  } catch (err) {
    res.status(500).send(err);
  }
});

router.post('/vote/:id', async (req, res) => {
  try {
    const voter = await Voter.findById(req.params.id);
    if (voter.hasVoted) return res.status(400).send('Already voted.');
    
    voter.vote = req.body.vote;
    voter.hasVoted = true;
    await voter.save();
    res.send('Vote recorded.');
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;
