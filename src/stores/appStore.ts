import { create } from 'zustand';

export interface ServiceNode {
  id: string;
  name: string;
  type: 'postgres' | 'redis' | 'mongodb';
  status: 'success' | 'error' | 'pending';
  pricePerHour: number;
  cpu: number;
  memory: number;
  disk: number;
  region: number;
  resourceValue: number;
}

export interface Application {
  id: string;
  name: string;
  icon: string;
  services: ServiceNode[];
}

interface AppState {
  selectedAppId: string | null;
  selectedNodeId: string | null;
  isPanelOpen: boolean;
  searchQuery: string;
  
  // Actions
  setSelectedApp: (appId: string | null) => void;
  setSelectedNode: (nodeId: string | null) => void;
  togglePanel: () => void;
  setSearchQuery: (query: string) => void;
  updateNodeResource: (nodeId: string, value: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedAppId: 'app-1',
  selectedNodeId: null,
  isPanelOpen: true,
  searchQuery: '',

  setSelectedApp: (appId) => set({ selectedAppId: appId }),
  setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),
  togglePanel: () => set((state) => ({ isPanelOpen: !state.isPanelOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  updateNodeResource: (nodeId, value) => set((state) => ({ 
    selectedNodeId: state.selectedNodeId 
  })),
}));
