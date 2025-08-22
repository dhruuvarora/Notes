const Collaboration = require('../models/Collaboration');
const Workspace = require('../models/Workspace');
const User = require('../models/User');

class CollaborationController {
  inviteCollaborator(req, res) {
    try {
      const { workspaceId, collaboratorEmail } = req.body;

      if (!workspaceId || !collaboratorEmail) {
        return res.status(400).json({ error: 'Workspace ID and collaborator email are required' });
      }

      // Check if workspace exists and user is admin
      const workspace = Workspace.findById(workspaceId);
      if (!workspace) {
        return res.status(404).json({ error: 'Workspace not found' });
      }

      if (workspace.adminId !== req.user.id) {
        return res.status(403).json({ error: 'Only workspace admin can invite collaborators' });
      }

      // Find collaborator user
      const collaborator = User.findByEmail(collaboratorEmail);
      if (!collaborator) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Check if already invited/collaborating
      const existingCollaboration = Collaboration.findByWorkspaceAndCollaborator(workspaceId, collaborator.id);
      if (existingCollaboration) {
        return res.status(400).json({ error: 'User is already invited or collaborating' });
      }

      // Create invitation
      const collaboration = Collaboration.create({
        workspaceId,
        collaboratorId: collaborator.id,
        invitedById: req.user.id
      });

      res.status(201).json({
        ...collaboration,
        collaborator: User.getPublicData(collaborator),
        workspace: workspace
      });
    } catch (error) {
      console.error('Invite collaborator error:', error);
      res.status(500).json({ error: 'Server error inviting collaborator' });
    }
  }

  getInvitations(req, res) {
    try {
      const invitations = Collaboration.findByCollaborator(req.user.id)
        .filter(collab => collab.status === 'pending');

      const invitationsWithDetails = invitations.map(invitation => {
        const workspace = Workspace.findById(invitation.workspaceId);
        const invitedBy = User.findById(invitation.invitedById);
        
        return {
          ...invitation,
          workspace,
          invitedBy: User.getPublicData(invitedBy)
        };
      });

      res.json(invitationsWithDetails);
    } catch (error) {
      console.error('Get invitations error:', error);
      res.status(500).json({ error: 'Server error fetching invitations' });
    }
  }

  respondToInvitation(req, res) {
    try {
      const { action } = req.body; // 'accept' or 'reject'
      const invitationId = req.params.id;

      if (!['accept', 'reject'].includes(action)) {
        return res.status(400).json({ error: 'Action must be either accept or reject' });
      }

      const invitation = Collaboration.findById(invitationId);
      if (!invitation) {
        return res.status(404).json({ error: 'Invitation not found' });
      }

      if (invitation.collaboratorId !== req.user.id) {
        return res.status(403).json({ error: 'You can only respond to your own invitations' });
      }

      if (invitation.status !== 'pending') {
        return res.status(400).json({ error: 'Invitation has already been responded to' });
      }

      const status = action === 'accept' ? 'accepted' : 'rejected';
      const updatedInvitation = Collaboration.updateStatus(invitationId, status);

      const workspace = Workspace.findById(updatedInvitation.workspaceId);
      const invitedBy = User.findById(updatedInvitation.invitedById);

      res.json({
        ...updatedInvitation,
        workspace,
        invitedBy: User.getPublicData(invitedBy)
      });
    } catch (error) {
      console.error('Respond to invitation error:', error);
      res.status(500).json({ error: 'Server error responding to invitation' });
    }
  }

  getCollaborations(req, res) {
    try {
      const workspaceId = req.params.workspaceId;
      
      // Check if user has access to workspace
      if (!Collaboration.hasAccess(req.user.id, workspaceId)) {
        return res.status(403).json({ error: 'Access denied to workspace' });
      }

      const collaborations = Collaboration.findByWorkspace(workspaceId);
      const collaborationsWithDetails = collaborations.map(collab => {
        const collaborator = User.findById(collab.collaboratorId);
        const invitedBy = User.findById(collab.invitedById);
        
        return {
          ...collab,
          collaborator: User.getPublicData(collaborator),
          invitedBy: User.getPublicData(invitedBy)
        };
      });

      res.json(collaborationsWithDetails);
    } catch (error) {
      console.error('Get collaborations error:', error);
      res.status(500).json({ error: 'Server error fetching collaborations' });
    }
  }
}

module.exports = new CollaborationController();
