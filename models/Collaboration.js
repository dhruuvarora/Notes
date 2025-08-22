class Collaboration {
  constructor() {
    this.collaborations = [];
  }

  create(collaborationData) {
    const collaboration = {
      id: Date.now().toString(),
      workspaceId: collaborationData.workspaceId,
      collaboratorId: collaborationData.collaboratorId,
      invitedById: collaborationData.invitedById,
      status: 'pending', // pending, accepted, rejected
      createdAt: new Date()
    };

    this.collaborations.push(collaboration);
    return collaboration;
  }

  findById(id) {
    return this.collaborations.find(collab => collab.id === id);
  }

  findByWorkspace(workspaceId) {
    return this.collaborations.filter(collab => collab.workspaceId === workspaceId);
  }

  findByCollaborator(collaboratorId) {
    return this.collaborations.filter(collab => collab.collaboratorId === collaboratorId);
  }

  findByWorkspaceAndCollaborator(workspaceId, collaboratorId) {
    return this.collaborations.find(collab => 
      collab.workspaceId === workspaceId && collab.collaboratorId === collaboratorId
    );
  }

  updateStatus(id, status) {
    const collabIndex = this.collaborations.findIndex(collab => collab.id === id);
    if (collabIndex === -1) return null;

    this.collaborations[collabIndex].status = status;
    this.collaborations[collabIndex].updatedAt = new Date();
    
    return this.collaborations[collabIndex];
  }

  getAccessibleWorkspaces(userId) {
    const acceptedCollaborations = this.collaborations.filter(collab => 
      collab.collaboratorId === userId && collab.status === 'accepted'
    );
    return acceptedCollaborations.map(collab => collab.workspaceId);
  }

  hasAccess(userId, workspaceId) {
    const Workspace = require('./Workspace');
    const workspace = Workspace.findById(workspaceId);
    
    if (!workspace) return false;
    if (workspace.adminId === userId) return true;
    
    const collaboration = this.findByWorkspaceAndCollaborator(workspaceId, userId);
    return collaboration && collaboration.status === 'accepted';
  }
}

module.exports = new Collaboration();