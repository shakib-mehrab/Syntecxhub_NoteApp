import { X, Save, Trash2, Pin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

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

interface NoteEditorProps {
  note: Note | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Note) => void;
  onDelete: (id: string, permanent?: boolean) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
  onRestore: (id: string) => void;
}

const colors = [
  { id: 'blue', class: 'bg-blue-500' },
  { id: 'purple', class: 'bg-purple-500' },
  { id: 'pink', class: 'bg-pink-500' },
  { id: 'green', class: 'bg-green-500' },
  { id: 'yellow', class: 'bg-yellow-500' },
  { id: 'orange', class: 'bg-orange-500' },
];

export function NoteEditor({
  note,
  isOpen,
  onClose,
  onSave,
  onDelete,
  onArchive,
  onUnarchive,
  onRestore,
}: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setSelectedColor(note.color);
      setIsPinned(note.isPinned || false);
    } else {
      setTitle('');
      setContent('');
      setSelectedColor('blue');
      setIsPinned(false);
    }
  }, [note]);

  const handleSave = () => {
    if (!note) return;

    onSave({
      ...note,
      title,
      content,
      color: selectedColor,
      isPinned,
    });
    onClose();
  };

  const handleDelete = () => {
    if (!note) return;
    onDelete(note.id, Boolean(note.isDeleted));
    onClose();
  };

  const handleArchive = () => {
    if (!note) return;
    if (note.isArchived) {
      onUnarchive(note.id);
    } else {
      onArchive(note.id);
    }
    onClose();
  };

  const handleRestore = () => {
    if (!note) return;
    onRestore(note.id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card rounded-2xl shadow-2xl z-50 overflow-hidden border border-border"
          >
            <div className="p-6 border-b border-border flex items-center justify-between bg-gradient-to-r from-indigo-500/5 to-purple-500/5">
              <div className="flex items-center gap-3">
                <h2>Edit Note</h2>

                <div className="flex items-center gap-1.5">
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.id)}
                      className={`w-6 h-6 rounded-full ${color.class} ${
                        selectedColor === color.id
                          ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110'
                          : 'opacity-50 hover:opacity-100'
                      } transition-all`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />

              <textarea
                placeholder="Start writing your note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
              />
            </div>

            <div className="p-6 border-t border-border bg-muted/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPinned(!isPinned)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                    isPinned
                      ? 'bg-indigo-500 text-white'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  <Pin className="w-4 h-4" />
                  Pin
                </button>

                {note?.isDeleted ? (
                  <>
                    <button
                      onClick={handleRestore}
                      className="px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center gap-2 hover:bg-emerald-500/20 transition-all"
                    >
                      Restore
                    </button>

                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center gap-2 hover:bg-red-500/20 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Forever
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleArchive}
                      className="px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-all"
                    >
                      {note?.isArchived ? 'Unarchive' : 'Archive'}
                    </button>

                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center gap-2 hover:bg-red-500/20 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                      Move To Trash
                    </button>
                  </>
                )}
              </div>

              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
              >
                <Save className="w-4 h-4" />
                Save Note
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
