import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchApplications, fetchServices, updateServiceResource } from '@/api/mockApi';

export const useApplications = () => {
  return useQuery({
    queryKey: ['applications'],
    queryFn: fetchApplications,
  });
};

export const useServices = (appId: string | null) => {
  return useQuery({
    queryKey: ['services', appId],
    queryFn: () => fetchServices(appId!),
    enabled: !!appId,
  });
};

export const useUpdateServiceResource = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ nodeId, value }: { nodeId: string; value: number }) =>
      updateServiceResource(nodeId, value),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
};
