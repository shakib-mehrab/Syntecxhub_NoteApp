import { FileText, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface EmptyStateProps {
  onCreateNote: () => void;
}

export function EmptyState({ onCreateNote }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full py-20"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center backdrop-blur-sm border border-indigo-500/20"
        >
          <FileText className="w-16 h-16 text-indigo-600 dark:text-indigo-400" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-2 -right-2 text-4xl"
        >
          ✨
        </motion.div>
      </div>

      <h2 className="mb-2">No notes yet</h2>
      <p className="text-muted-foreground mb-8 text-center max-w-md">
        Start capturing your ideas ✨
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onCreateNote}
        className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
      >
        <Plus className="w-5 h-5" />
        Create your first note
      </motion.button>
    </motion.div>
  );
}
