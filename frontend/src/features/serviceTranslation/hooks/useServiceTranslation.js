import { useQuery, useMutation } from '@tanstack/react-query';
import { getAllServices, getTranslation } from '../../../api/serviceApi';

export const useServiceTranslation = () => {
  // 1. Fetch the list of all services on component load
  const {
    data: services,
    isLoading: isServicesLoading,
    isError: isServicesError,
  } = useQuery({
    queryKey: ['services'], // The cache key for this data
    queryFn: getAllServices, // The function to call
  });

  // 2. Set up a "mutation" to call when the user *clicks* a button
  // A mutation is for POST/PUT/DELETE, or any "action"
  const {
    mutate: fetchTranslation,
    data: translation,
    isPending: isTranslationPending, // 'isPending' is the new 'isLoading' for mutations
    isError: isTranslationError,
  } = useMutation({
    mutationFn: ({ serviceId, language }) =>
      getTranslation(serviceId, language),
  });

  // 3. Return all the data and functions for our components to use
  return {
    services,
    isServicesLoading,
    isServicesError,
    fetchTranslation,
    translation,
    isTranslationPending,
    isTranslationError,
  };
};