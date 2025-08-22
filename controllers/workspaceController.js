const Workspace = require('../models/Workspace');
const User = require('../models/User');
const Collaboration = require('../models/Collaboration');

class WorkspaceController {
  createWorkspace(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: 'Workspace name is required' });
      }

      const workspace = Workspace.create({
        name,
        adminId: req.user.id
      });

      res.status(201).json(workspace);
    } catch (error) {
      console.error('Create workspace error:', error);
      res.status(500).json({ error: 'Server error creating workspace' });
    }
  }

  getWorkspaces(req, res) {
    try {
      // Get workspaces where user is admin
      const ownWorkspaces = Workspace.findByAdmin(req.user.id);
      
      // Get workspaces where user is collaborator
      const collaboratorWorkspaces = Collaboration.getAccessibleWorkspaces(req.user.id)
        .map(workspaceId => Workspace.findById(workspaceId))
        .filter(workspace => workspace);

      const allWorkspaces = [...ownWorkspaces, ...collaboratorWorkspaces];

      res.json(allWorkspaces);
    } catch (error) {
      console.error('Get workspaces error:', error);
      res.status(500).json({ error: 'Server error fetching workspaces' });
    }
  }

  getWorkspaceById(req, res) {
    try {
      const workspace = Workspace.findById(req.params.id);
      
      if (!workspace) {
        return res.status(404).json({ error: 'Workspace not found' });
      }

      if (!Collaboration.hasAccess(req.user.id, workspace.id)) {
        return res.status(403).json({ error: 'Access denied to workspace' });
      }

      // Get collaborators
      const collaborations = Collaboration.findByWorkspace(workspace.id);
      const collaborators = collaborations
        .filter(collab => collab.status === 'accepted')
        .map(collab => {
          const user = User.findById(collab.collaboratorId);
          return User.getPublicData(user);
        });

      const admin = User.getPublicData(User.findById(workspace.adminId));

      res.json({
        ...workspace,
        admin,
        collaborators
      });
    } catch (error) {
      console.error('Get workspace error:', error);
      res.status(500).json({ error: 'Server error fetching workspace' });
    }
  }
}

module.exports = new WorkspaceController();