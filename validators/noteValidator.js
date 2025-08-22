const Joi = require('joi');

const createNoteSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  body: Joi.string().required(),
  tags: Joi.array().items(Joi.string().max(50)).optional(),
  workspaceId: Joi.string().optional()
});

const updateNoteSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  body: Joi.string().optional(),
  tags: Joi.array().items(Joi.string().max(50)).optional()
});

const validateCreateNote = (req, res, next) => {
  const { error } = createNoteSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

const validateUpdateNote = (req, res, next) => {
  const { error } = updateNoteSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = { validateCreateNote, validateUpdateNote };