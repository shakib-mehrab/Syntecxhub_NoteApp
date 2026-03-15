import { useState, useEffect } from 'react';
import { TopNavigation } from './components/TopNavigation';
import { Sidebar } from './components/Sidebar';
import { NoteCard } from './components/NoteCard';
import { NoteEditor } from './components/NoteEditor';
import { EmptyState } from './components/EmptyState';
import { FloatingActionButton } from './components/FloatingActionButton';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  color: string;
  isFavorite: boolean;
  isPinned?: boolean;
  isArchived?: boolean;
  isDeleted?: boolean;
}

const STORAGE_KEYS = {
  notes: 'smartnotes.notes',
  darkMode: 'smartnotes.darkMode',
  activeSection: 'smartnotes.activeSection',
} as const;

function parseStoredNotes(raw: string | null): Note[] | null {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Array<Omit<Note, 'createdAt'> & { createdAt: string }>;

    if (!Array.isArray(parsed)) return null;

    return parsed.map((note) => ({
      ...note,
      createdAt: new Date(note.createdAt),
    }));
  } catch {
    return null;
  }
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.darkMode) === 'true';
  });
  const [activeSection, setActiveSection] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.activeSection) || 'all';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState<Note[]>(() => {
    return parseStoredNotes(localStorage.getItem(STORAGE_KEYS.notes)) || [];
  });
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    localStorage.setItem(STORAGE_KEYS.darkMode, String(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.activeSection, activeSection);
  }, [activeSection]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      content: '',
      createdAt: new Date(),
      color: 'blue',
      isFavorite: false,
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
    setIsEditorOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setSelectedNote(note);
    setIsEditorOpen(true);
  };

  const handleSaveNote = (updatedNote: Note) => {
    setNotes(notes.map(note => note.id === updatedNote.id ? updatedNote : note));
  };

  const handleArchiveNote = (id: string) => {
    setNotes(notes.map((note) => {
      if (note.id !== id) return note;

      return {
        ...note,
        isArchived: true,
        isDeleted: false,
      };
    }));
  };

  const handleUnarchiveNote = (id: string) => {
    setNotes(notes.map((note) => {
      if (note.id !== id) return note;

      return {
        ...note,
        isArchived: false,
      };
    }));
  };

  const handleDeleteNote = (id: string, permanent = false) => {
    setNotes((prevNotes) => {
      if (permanent) {
        return prevNotes.filter((note) => note.id !== id);
      }

      return prevNotes.map((note) => {
        if (note.id !== id) return note;

        return {
          ...note,
          isDeleted: true,
          isArchived: false,
        };
      });
    });
  };

  const handleRestoreNote = (id: string) => {
    setNotes(notes.map((note) => {
      if (note.id !== id) return note;

      return {
        ...note,
        isDeleted: false,
        isArchived: false,
      };
    }));
  };

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setNotes(notes.map(note =>
      note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
    ));
  };

  const filteredNotes = notes.filter(note => {
    if (activeSection === 'favorites' && !note.isFavorite) return false;
    if (activeSection === 'archived' && !note.isArchived) return false;
    if (activeSection === 'trash' && !note.isDeleted) return false;
    if (activeSection !== 'trash' && note.isDeleted) return false;
    if (activeSection !== 'archived' && activeSection !== 'trash' && note.isArchived) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      );
    }

    return true;
  }).sort((a, b) => {
    const pinnedDelta = Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned));
    if (pinnedDelta !== 0) return pinnedDelta;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  const noteCounts = {
    all: notes.filter(n => !n.isDeleted && !n.isArchived).length,
    favorites: notes.filter(n => n.isFavorite && !n.isDeleted && !n.isArchived).length,
    archived: notes.filter(n => n.isArchived && !n.isDeleted).length,
    trash: notes.filter(n => n.isDeleted).length,
  };

  return (
    <div className="size-full flex flex-col bg-background">
      <TopNavigation
        onAddNote={handleAddNote}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          noteCounts={noteCounts}
        />

        <main className="flex-1 overflow-auto">
          {filteredNotes.length === 0 ? (
            <EmptyState onCreateNote={handleAddNote} />
          ) : (
            <div className="p-8">
              <div className="mb-6">
                <h2 className="capitalize">{activeSection === 'all' ? 'All Notes' : activeSection}</h2>
                <p className="text-muted-foreground">
                  {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onClick={() => handleEditNote(note)}
                    onToggleFavorite={(e) => handleToggleFavorite(e, note.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <FloatingActionButton onClick={handleAddNote} />

      <NoteEditor
        note={selectedNote}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveNote}
        onDelete={handleDeleteNote}
        onArchive={handleArchiveNote}
        onUnarchive={handleUnarchiveNote}
        onRestore={handleRestoreNote}
      />
    </div>
  );
}