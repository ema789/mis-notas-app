// Importamos la librería axios para realizar peticiones HTTP
import axios from 'axios';

// Creamos una instancia personalizada de Axios con la URL base de nuestro backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000', // Lee la URL desde .env o usa puerto 3000 por defecto
  headers: {
    'Content-Type': 'application/json', // Define el formato de datos JSON para las peticiones
  },
});

let requestCount = 0;

// Registrar interceptores para controlar el estado del loading
export const setupAxiosInterceptors = (
  onStart: () => void,
  onFinish: () => void
) => {
  api.interceptors.request.use(
    (config) => {
      if (requestCount === 0) {
        onStart();
      }
      requestCount++;
      return config;
    },
    (error) => {
      requestCount--;
      if (requestCount === 0) {
        onFinish();
      }
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      requestCount--;
      if (requestCount === 0) {
        onFinish();
      }
      return response;
    },
    (error) => {
      requestCount--;
      if (requestCount === 0) {
        onFinish();
      }
      return Promise.reject(error);
    }
  );
};

// Exportamos la instancia para reutilizarla en los servicios de la aplicación
export default api;


