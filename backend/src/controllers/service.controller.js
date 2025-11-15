import { serviceService } from '../services/service.service.js';

// We use async/await and a try/catch block
// Any errors are passed to 'next' to be handled by our globalErrorHandler

// The new function to add
const handleGetTranslation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { language } = req.body; // 'language' is here thanks to our validator

    const translation = await serviceService.getTranslation(id, language);

    res.status(200).json(translation);
  } catch (error) {
    // Handle 'Service not found' or AI errors
    if (error.message === 'Service not found') {
      return res.status(404).json({ message: error.message });
    }
    next(error); // Pass other errors to global handler
  }
};


const handleGetAllServices = async (req, res, next) => {
  try {
    // The controller calls the service, it doesn't know about the database
    const services = await serviceService.getAllServices();
    
    // Send the successful response
    res.status(200).json(services);
  } catch (error) {
    // Pass the error to the global error handler
    next(error);
  }
};

export const serviceController = {
  handleGetAllServices,
  handleGetTranslation,
};