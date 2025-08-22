const Note = require('../models/Note');
const User = require('../models/User');
const Collaboration = require('../models/Collaboration');

class NoteController {
  createNote(req, res) {
    try {
      const { title, body, tags, workspaceId } = req.body;

      // Check workspace access if provided
      if (workspaceId && !Collaboration.hasAccess(req.user.id, workspaceId)) {
        return res.status(403).json({ error: 'Access denied to workspace' });
      }

      // Create note
      const note = Note.create({
        title,
        body,
        tags,
        authorId: req.user.id,
        workspaceId
      });

      // Add author information
      const author = User.findById(note.authorId);
      res.status(201).json({
        ...note,
        author: User.getPublicData(author)
      });
    } catch (error) {
      console.error('Create note error:', error);
      res.status(500).json({ error: 'Server error creating note' });
    }
  }

  getNotes(req, res) {
    try {
      const { tags, workspaceId } = req.query;

      // Get accessible workspaces
      const accessibleWorkspaces = Collaboration.getAccessibleWorkspaces(req.user.id);
      
      // Get user's own workspaces (if admin)
      const ownWorkspaces = require('../models/Workspace').findByAdmin(req.user.id);
      ownWorkspaces.forEach(workspace => {
        if (!accessibleWorkspaces.includes(workspace.id)) {
          accessibleWorkspaces.push(workspace.id);
        }
      });

      let notes = Note.findAccessibleNotes(req.user.id, accessibleWorkspaces);

      // Filter by workspace if specified
      if (workspaceId) {
        if (!Collaboration.hasAccess(req.user.id, workspaceId)) {
          return res.status(403).json({ error: 'Access denied to workspace' });
        }
        notes = notes.filter(note => note.workspaceId === workspaceId);
      }

      // Filter by tags if provided
      if (tags) {
        const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
        notes = notes.filter(note =>
          tagArray.some(tag => 
            note.tags.some(noteTag => noteTag.toLowerCase().includes(tag))
          )
        );
      }

      // Add author information
      const notesWithAuthors = notes.map(note => {
        const author = User.findById(note.authorId);
        return {
          ...note,
          author: User.getPublicData(author)
        };
      });

      res.json(notesWithAuthors);
    } catch (error) {
      console.error('Get notes error:', error);
      res.status(500).json({ error: 'Server error fetching notes' });
    }
  }

  getNoteById(req, res) {
    try {
      const note = Note.findById(req.params.id);
      
      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }

      // Check access
      if (note.workspaceId) {
        if (!Collaboration.hasAccess(req.user.id, note.workspaceId)) {
          return res.status(403).json({ error: 'Access denied' });
        }
      } else if (note.authorId !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }

      const author = User.findById(note.authorId);
      res.json({
        ...note,
        author: User.getPublicData(author)
      });
    } catch (error) {
      console.error('Get note error:', error);
      res.status(500).json({ error: 'Server error fetching note' });
    }
  }

  updateNote(req, res) {
    try {
      const { title, body, tags } = req.body;
      const note = Note.findById(req.params.id);
      
      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }

      // Check edit permissions
      const canEdit = note.authorId === req.user.id || 
                     (note.workspaceId && Collaboration.hasAccess(req.user.id, note.workspaceId));
      
      if (!canEdit) {
        return res.status(403).json({ error: 'Permission denied' });
      }

      const updatedNote = Note.update(req.params.id, { title, body, tags });
      const author = User.findById(updatedNote.authorId);

      res.json({
        ...updatedNote,
        author: User.getPublicData(author)
      });
    } catch (error) {
      console.error('Update note error:', error);
      res.status(500).json({ error: 'Server error updating note' });
    }
  }

  deleteNote(req, res) {
    try {
      const note = Note.findById(req.params.id);
      
      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }

      // Only author can delete
      if (note.authorId !== req.user.id) {
        return res.status(403).json({ error: 'Only the author can delete this note' });
      }

      const deleted = Note.delete(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: 'Failed to delete note' });
      }

      res.json({ message: 'Note deleted successfully' });
    } catch (error) {
      console.error('Delete note error:', error);
      res.status(500).json({ error: 'Server error deleting note' });
    }
  }
}

module.exports = new NoteController();