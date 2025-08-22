class Workspace {
  constructor() {
    this.workspaces = [];
  }

  create(workspaceData) {
    const workspace = {
      id: Date.now().toString(),
      name: workspaceData.name,
      adminId: workspaceData.adminId,
      createdAt: new Date()
    };

    this.workspaces.push(workspace);
    return workspace;
  }

  findById(id) {
    return this.workspaces.find(workspace => workspace.id === id);
  }

  findByAdmin(adminId) {
    return this.workspaces.filter(workspace => workspace.adminId === adminId);
  }

  findAll() {
    return this.workspaces;
  }

  update(id, updateData) {
    const workspaceIndex = this.workspaces.findIndex(workspace => workspace.id === id);
    if (workspaceIndex === -1) return null;

    const updatedWorkspace = {
      ...this.workspaces[workspaceIndex],
      ...updateData
    };

    this.workspaces[workspaceIndex] = updatedWorkspace;
    return updatedWorkspace;
  }

  delete(id) {
    const workspaceIndex = this.workspaces.findIndex(workspace => workspace.id === id);
    if (workspaceIndex === -1) return false;
    
    this.workspaces.splice(workspaceIndex, 1);
    return true;
  }
}

module.exports = new Workspace();