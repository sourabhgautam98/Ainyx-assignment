import { Github, Cpu, Box, Leaf, Database, Grid3X3, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RailItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  colorClass?: string;
}

const railItems: RailItem[] = [
  { icon: Github, label: 'GitHub' },
  { icon: Cpu, label: 'Services', active: true, colorClass: 'text-primary' },
  { icon: Box, label: 'Storage', colorClass: 'text-red-500' },
  { icon: Leaf, label: 'Environment', colorClass: 'text-green-500' },
  { icon: Database, label: 'Database', colorClass: 'text-amber-400' },
  { icon: Grid3X3, label: 'Grid', colorClass: 'text-amber-400' },
  { icon: Network, label: 'Network', colorClass: 'text-cyan-400' },
];

export const LeftRail = () => {
  return (
    <div className="w-14 bg-rail-bg border-r border-border flex flex-col items-center py-4 gap-2">
      {railItems.map((item, index) => (
        <Button
          key={index}
          variant="ghost"
          size="icon"
          className={cn(
            'w-10 h-10 rounded-lg transition-all',
            item.active 
              ? 'bg-muted text-primary' 
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50',
            item.colorClass
          )}
        >
          <item.icon className="w-5 h-5" />
        </Button>
      ))}
    </div>
  );
};
