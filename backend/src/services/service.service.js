import { serviceModel } from '../models/service.model.js';
import { translationModel } from '../models/translation.model.js';
import { geminiService } from './gemini.service.js';

// The new function to add
const getTranslation = async (serviceId, language) => {
  // 1. Check cache first
  const cached = await translationModel.findByServiceAndLanguage(serviceId, language);
  if (cached) {
    return { ...cached, cache: 'hit' }; // Send it back
  }

  // 2. Cache MISS: Get the original service text
  const service = await serviceModel.findById(serviceId);
  if (!service) {
    throw new Error('Service not found'); // This will be caught by controller
  }

  // 3. Call the AI Service
  const simplifiedText = await geminiService.generateSimplifiedText(
    service.official_text,
    language
  );

  // 4. Save the new translation to our cache (the DB)
  await translationModel.create(serviceId, language, simplifiedText);

  // 5. Return the new translation
  return { simplified_text: simplifiedText, cache: 'miss' };
};


const getAllServices = async () => {
  try {
    // Call the model to get the data
    const services = await serviceModel.findAll();
    return services;
  } catch (error) {
    // Let the controller handle this error
    throw error;
  }
};

export const serviceService = {
  getAllServices,
  getTranslation,
};