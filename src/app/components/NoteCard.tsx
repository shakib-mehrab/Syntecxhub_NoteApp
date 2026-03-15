import { Star, MoreVertical, Pin } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  color: string;
  isFavorite: boolean;
  isPinned?: boolean;
}

interface NoteCardProps {
  note: Note;
  onClick: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

const colorClasses: Record<string, string> = {
  blue: 'bg-blue-100 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
  purple: 'bg-purple-100 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
  pink: 'bg-pink-100 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800',
  green: 'bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-800',
  yellow: 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
  orange: 'bg-orange-100 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
};

export function NoteCard({ note, onClick, onToggleFavorite }: NoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={onClick}
      className={`group relative p-4 rounded-xl border cursor-pointer transition-all hover:shadow-lg ${
        colorClasses[note.color] || 'bg-card border-border'
      }`}
    >
      <div className="absolute top-3 left-3 w-1 h-8 rounded-full bg-gradient-to-b from-indigo-500 to-purple-600"></div>

      <div className="pl-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="pr-8 line-clamp-2">{note.title || 'Untitled'}</h3>
          <button
            onClick={onToggleFavorite}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/50 dark:hover:bg-black/20 rounded"
          >
            <Star
              className={`w-4 h-4 ${
                note.isFavorite
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        </div>

        <p className="text-muted-foreground mb-3 line-clamp-3">
          {note.content || 'No content'}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{format(note.createdAt, 'MMM d, yyyy')}</span>
            {note.isPinned && <Pin className="w-3.5 h-3.5 text-indigo-500" />}
          </div>

          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/50 dark:hover:bg-black/20 rounded">
            <MoreVertical className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
