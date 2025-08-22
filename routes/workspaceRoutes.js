const express = require('express');
const router = express.Router();
const workspaceController = require('../controllers/workspaceController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.post('/', authenticateToken, requireAdmin, workspaceController.createWorkspace);
router.get('/', authenticateToken, workspaceController.getWorkspaces);
router.get('/:id', authenticateToken, workspaceController.getWorkspaceById);

module.exports = router;