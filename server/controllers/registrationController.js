const Registration = require('../models/Registration');

exports.registerEvent = async (req, res) => {
  const existing = await Registration.findOne({ user: req.user.id, event: req.params.eventId });
  if (existing) return res.status(400).send('Already registered');
  const reg = new Registration({ user: req.user.id, event: req.params.eventId });
  await reg.save();
  res.status(201).json(reg);
};

exports.getMyRegistrations = async (req, res) => {
  const registrations = await Registration.find({ user: req.user.id }).populate('event');
  res.json(registrations);
};

exports.cancelRegistration = async (req, res) => {
  const reg = await Registration.findById(req.params.registrationId);
  if (!reg || reg.user.toString() !== req.user.id) return res.status(403).send('Forbidden');
  await reg.remove();
  res.sendStatus(204);
};
