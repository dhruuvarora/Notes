const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { authenticateToken } = require('../middleware/auth');
const { validateCreateNote, validateUpdateNote } = require('../validators/noteValidator');

router.post('/', authenticateToken, validateCreateNote, noteController.createNote);
router.get('/', authenticateToken, noteController.getNotes);
router.get('/:id', authenticateToken, noteController.getNoteById);
router.put('/:id', authenticateToken, validateUpdateNote, noteController.updateNote);
router.delete('/:id', authenticateToken, noteController.deleteNote);

module.exports = router;