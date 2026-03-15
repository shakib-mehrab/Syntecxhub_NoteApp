import { Search, User, Plus, Moon, Sun } from 'lucide-react';

interface TopNavigationProps {
  onAddNote: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function TopNavigation({
  onAddNote,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode
}: TopNavigationProps) {
  return (
    <nav className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <h1 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SmartNotes
            </h1>
          </div>

          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDarkMode}
            className="w-10 h-10 rounded-lg bg-muted/50 hover:bg-muted flex items-center justify-center transition-all hover:scale-105"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-foreground" />
            ) : (
              <Moon className="w-5 h-5 text-foreground" />
            )}
          </button>

          <button
            onClick={onAddNote}
            className="h-10 px-4 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            New Note
          </button>

          <button className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white hover:scale-105 transition-transform">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
