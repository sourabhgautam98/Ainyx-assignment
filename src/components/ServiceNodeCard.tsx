import { useState, memo } from 'react';
import { Settings, Cpu, HardDrive, Globe, CheckCircle, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import type { ServiceNode } from '@/stores/appStore';

interface ServiceNodeCardProps {
  data: ServiceNode;
  selected?: boolean;
}

const serviceIcons: Record<string, { icon: string; bgColor: string }> = {
  postgres: { icon: '🐘', bgColor: 'bg-blue-600' },
  redis: { icon: '🔴', bgColor: 'bg-red-600' },
  mongodb: { icon: '🍃', bgColor: 'bg-green-600' },
};

type TabType = 'cpu' | 'memory' | 'disk' | 'region';

const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'cpu', label: 'CPU', icon: Cpu },
  { id: 'memory', label: 'Memory', icon: HardDrive },
  { id: 'disk', label: 'Disk', icon: HardDrive },
  { id: 'region', label: 'Region', icon: Globe },
];

export const ServiceNodeCard = memo(({ data, selected }: ServiceNodeCardProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('cpu');
  const [sliderValue, setSliderValue] = useState(50);
  const [inputValue, setInputValue] = useState(data.resourceValue.toString());

  const serviceConfig = serviceIcons[data.type] || serviceIcons.postgres;

  const getStatValue = (tab: TabType) => {
    switch (tab) {
      case 'cpu': return data.cpu;
      case 'memory': return data.memory;
      case 'disk': return data.disk;
      case 'region': return data.region;
    }
  };

  const getStatUnit = (tab: TabType) => {
    switch (tab) {
      case 'memory': return 'GB';
      case 'disk': return 'GB';
      default: return '';
    }
  };

  return (
    <div
      className={cn(
        'w-72 bg-node-bg border border-node-border rounded-xl p-4 transition-all duration-200',
        selected && 'ring-2 ring-primary shadow-lg shadow-primary/10'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{serviceConfig.icon}</span>
          <span className="font-semibold text-foreground">{data.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="price">${data.pricePerHour.toFixed(2)}/HR</Badge>
          <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-foreground">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex items-center justify-between mb-3 text-sm">
        <span className="text-muted-foreground">{data.cpu}</span>
        <span className="text-muted-foreground">{data.memory} GB</span>
        <span className="text-muted-foreground">{data.disk.toFixed(2)} GB</span>
        <span className="text-muted-foreground">{data.region}</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 p-1 bg-muted/50 rounded-lg">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-all',
              activeTab === tab.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Slider with Input */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <div className="h-2 rounded-full slider-gradient-track" />
          <Slider
            value={[sliderValue]}
            onValueChange={([v]) => {
              setSliderValue(v);
              setInputValue((v * 0.001).toFixed(2));
            }}
            max={100}
            step={1}
            className="absolute inset-0"
          />
        </div>
        <Input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-16 text-center text-sm bg-muted border-border"
        />
      </div>

      {/* Status & Provider */}
      <div className="flex items-center justify-between">
        {data.status === 'success' ? (
          <Badge variant="success" className="gap-1">
            <CheckCircle className="w-3 h-3" />
            Success
          </Badge>
        ) : (
          <Badge variant="error" className="gap-1">
            <AlertTriangle className="w-3 h-3" />
            Error
          </Badge>
        )}
        <span className="text-warning font-bold text-lg tracking-tight">aws</span>
      </div>
    </div>
  );
});

ServiceNodeCard.displayName = 'ServiceNodeCard';
