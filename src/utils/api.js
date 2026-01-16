// Base URL for API requests - will be set in Vercel environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

// Helper function to handle API responses
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  
  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
}

export const api = {
  /**
   * Submit a new lead
   * @param {Object} leadData - The lead information
   * @returns {Promise<Object>} The created lead
   */
  async submitLead(leadData) {
    const response = await fetch(`${API_BASE_URL}/api/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadData)
    });
    
    return handleResponse(response);
  },
  
  /**
   * Generic GET request
   * @param {string} endpoint - The API endpoint
   * @returns {Promise<any>} The response data
   */
  async get(endpoint) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    return handleResponse(response);
  },
  
  /**
   * Generic POST request
   * @param {string} endpoint - The API endpoint
   * @param {Object} data - The data to send
   * @returns {Promise<any>} The response data
   */
  async post(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });
    
    return handleResponse(response);
  },
  
  /**
   * Generic PUT request
   * @param {string} endpoint - The API endpoint
   * @param {Object} data - The data to update
   * @returns {Promise<any>} The response data
   */
  async put(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });
    
    return handleResponse(response);
  },
  
  async delete(endpoint) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Something went wrong');
    }
    
    return response.json();
  }
};
