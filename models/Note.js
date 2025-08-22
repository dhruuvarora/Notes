class Note {
  constructor() {
    this.notes = [];
  }

  create(noteData) {
    const note = {
      id: Date.now().toString(),
      title: noteData.title,
      body: noteData.body,
      tags: Array.isArray(noteData.tags) ? noteData.tags : [],
      authorId: noteData.authorId,
      workspaceId: noteData.workspaceId || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.notes.push(note);
    return note;
  }

  findById(id) {
    return this.notes.find(note => note.id === id);
  }

  findByAuthor(authorId) {
    return this.notes.filter(note => note.authorId === authorId);
  }

  findByWorkspace(workspaceId) {
    return this.notes.filter(note => note.workspaceId === workspaceId);
  }

  findByTags(tags) {
    const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
    return this.notes.filter(note =>
      tagArray.some(tag => 
        note.tags.some(noteTag => noteTag.toLowerCase().includes(tag))
      )
    );
  }

  update(id, updateData) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return null;

    const updatedNote = {
      ...this.notes[noteIndex],
      ...updateData,
      updatedAt: new Date()
    };

    this.notes[noteIndex] = updatedNote;
    return updatedNote;
  }

  delete(id) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return false;
    
    this.notes.splice(noteIndex, 1);
    return true;
  }

  findAccessibleNotes(userId, accessibleWorkspaceIds) {
    return this.notes.filter(note => {
      if (!note.workspaceId) {
        return note.authorId === userId;
      }
      return accessibleWorkspaceIds.includes(note.workspaceId);
    });
  }
}

module.exports = new Note();
