import apiClient from './apiClient.js';

/**
 * Fetches all available services
 * @returns {Promise<Array>} A list of services
 */
export const getAllServices = async () => {
  try {
    const { data } = await apiClient.get('/services');
    return data;
  } catch (error) {
    console.error('Error fetching services:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch services');
  }
};

/**
 * Fetches a simplified translation for a service
 * @param {string} serviceId - The ID of the service
 * @param {string} language - The language code ('en' or 'sw')
 * @returns {Promise<Object>} The translation object
 */
export const getTranslation = async (serviceId, language) => {
  try {
    const { data } = await apiClient.post(`/services/${serviceId}/translate`, {
      language,
    });
    return data;
  } catch (error) {
    console.error('Error getting translation:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to get translation');
  }
};