const express = require('express');
const router = express.Router();
const collaborationController = require('../controllers/collaborationController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.post('/invite', authenticateToken, requireAdmin, collaborationController.inviteCollaborator);
router.get('/invitations', authenticateToken, collaborationController.getInvitations);
router.put('/invitations/:id/respond', authenticateToken, collaborationController.respondToInvitation);
router.get('/workspace/:workspaceId', authenticateToken, collaborationController.getCollaborations);

module.exports = router;