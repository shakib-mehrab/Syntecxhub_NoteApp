import { FileText, Star, Archive, Trash2, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  noteCounts: {
    all: number;
    favorites: number;
    archived: number;
    trash: number;
  };
}

export function Sidebar({ activeSection, onSectionChange, noteCounts }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'all', label: 'All Notes', icon: FileText, count: noteCounts.all },
    { id: 'favorites', label: 'Favorites', icon: Star, count: noteCounts.favorites },
    { id: 'archived', label: 'Archived', icon: Archive, count: noteCounts.archived },
    { id: 'trash', label: 'Trash', icon: Trash2, count: noteCounts.trash },
  ];

  return (
    <aside
      className={`h-full border-r border-border bg-card/30 backdrop-blur-sm transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="h-full flex flex-col">
        <div className="p-4 flex justify-end">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-all"
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <nav className="flex-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`w-full mb-1 px-3 py-2.5 rounded-lg flex items-center gap-3 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400'
                    : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : ''}`} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted">
                      {item.count}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
