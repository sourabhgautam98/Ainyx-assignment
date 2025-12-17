import { ChevronUp, MoreHorizontal, Share2, Moon, Sun, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/stores/appStore';
import { useApplications } from '@/hooks/useApplications';

export const TopBar = () => {
  const { selectedAppId } = useAppStore();
  const { data: apps } = useApplications();
  
  const selectedApp = apps?.find(app => app.id === selectedAppId);

  return (
    <header className="h-14 bg-background border-b border-border flex items-center justify-between px-4">
      {/* Left section */}
      <div className="flex items-center gap-3">
        {/* Logo */}
        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-foreground" fill="currentColor">
            <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
          </svg>
        </div>
        
        {/* App selector */}
        <Button 
          variant="ghost" 
          className="flex items-center gap-2 bg-muted hover:bg-muted/80 px-3 py-2 rounded-lg"
        >
          <span className="w-6 h-6 bg-primary/20 rounded flex items-center justify-center text-sm">
            🔑
          </span>
          <span className="text-sm font-medium text-foreground">
            {selectedApp?.name || 'Select App'}
          </span>
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
          <MoreHorizontal className="w-4 h-4 text-muted-foreground ml-2" />
        </Button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Share2 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Moon className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Sun className="w-5 h-5" />
        </Button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center ml-2">
          <User className="w-5 h-5 text-primary-foreground" />
        </div>
      </div>
    </header>
  );
};
