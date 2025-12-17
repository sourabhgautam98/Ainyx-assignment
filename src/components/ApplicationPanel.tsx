import { Search, Plus, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/stores/appStore';
import { useApplications } from '@/hooks/useApplications';
import { cn } from '@/lib/utils';

const iconMap: Record<string, string> = {
  'app-1': '🔑',
  'app-2': '⚙️',
  'app-3': '🐍',
  'app-4': '💎',
  'app-5': '🌿',
};

export const ApplicationPanel = () => {
  const { selectedAppId, setSelectedApp, searchQuery, setSearchQuery, isPanelOpen } = useAppStore();
  const { data: apps, isLoading } = useApplications();

  const filteredApps = apps?.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isPanelOpen) return null;

  return (
    <div className="w-80 bg-panel-bg border-r border-border flex flex-col animate-fade-in">
      {/* Header */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">Application</h2>
        
        {/* Search and Add */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-muted border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* App List */}
      <div className="flex-1 overflow-y-auto px-2">
        {isLoading ? (
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            Loading...
          </div>
        ) : (
          <div className="space-y-1">
            {filteredApps?.map(app => (
              <button
                key={app.id}
                onClick={() => setSelectedApp(app.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left',
                  selectedAppId === app.id
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                )}
              >
                <span className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center text-base">
                  {iconMap[app.id] || '📦'}
                </span>
                <span className="flex-1 text-sm font-medium truncate">{app.name}</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
