import type { Application, ServiceNode } from '@/stores/appStore';

// Simulated delay for realistic API behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockApplications: Application[] = [
  {
    id: 'app-1',
    name: 'supertokens-golang',
    icon: '🔑',
    services: [],
  },
  {
    id: 'app-2',
    name: 'supertokens-java',
    icon: '⚙️',
    services: [],
  },
  {
    id: 'app-3',
    name: 'supertokens-python',
    icon: '🐍',
    services: [],
  },
  {
    id: 'app-4',
    name: 'supertokens-ruby',
    icon: '💎',
    services: [],
  },
  {
    id: 'app-5',
    name: 'supertokens-go',
    icon: '🌿',
    services: [],
  },
];

const mockServices: ServiceNode[] = [
  {
    id: 'node-1',
    name: 'Postgres',
    type: 'postgres',
    status: 'success',
    pricePerHour: 0.03,
    cpu: 0.02,
    memory: 0.05,
    disk: 10.0,
    region: 1,
    resourceValue: 0.02,
  },
  {
    id: 'node-2',
    name: 'Redis',
    type: 'redis',
    status: 'error',
    pricePerHour: 0.03,
    cpu: 0.02,
    memory: 0.05,
    disk: 10.0,
    region: 1,
    resourceValue: 0.02,
  },
  {
    id: 'node-3',
    name: 'Mongodb',
    type: 'mongodb',
    status: 'error',
    pricePerHour: 0.03,
    cpu: 0.02,
    memory: 0.05,
    disk: 10.0,
    region: 1,
    resourceValue: 0.02,
  },
];

export const fetchApplications = async (): Promise<Application[]> => {
  await delay(300);
  return mockApplications;
};

export const fetchServices = async (appId: string): Promise<ServiceNode[]> => {
  await delay(400);
  return mockServices;
};

export const updateServiceResource = async (
  nodeId: string, 
  value: number
): Promise<ServiceNode> => {
  await delay(200);
  const service = mockServices.find(s => s.id === nodeId);
  if (!service) throw new Error('Service not found');
  service.resourceValue = value;
  return service;
};
