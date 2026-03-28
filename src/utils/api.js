// API Utility Functions for SAGMA x eduSYMS Proposal

class ApiClient {
  constructor() {
    this.baseURL = window.location.origin;
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  async request(endpoint, options = {}) {
    const cacheKey = `${endpoint}-${JSON.stringify(options)}`;
    
    // Check cache first for GET requests
    if (!options.method || options.method === 'GET') {
      const cached = this.cache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }
    }

    try {
      const url = `${this.baseURL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Cache GET requests
      if (!options.method || options.method === 'GET') {
        this.cache.set(cacheKey, {
          data,
          timestamp: Date.now(),
        });
      }

      return data;
    } catch (error) {
      console.error(`API Error for ${endpoint}:`, error);
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint);
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }

  clearCache() {
    this.cache.clear();
  }
}

// API Service Functions
export const apiService = {
  // Overview data
  async getOverview() {
    try {
      const data = await apiClient.get('/api/overview');
      return data;
    } catch (error) {
      // Fallback to mock data if API fails
      return import('../data/mockData.js').then(module => module.overviewData);
    }
  },

  // Features data
  async getFeatures() {
    try {
      const data = await apiClient.get('/api/features');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.featuresData);
    }
  },

  // Timeline data
  async getTimeline() {
    try {
      const data = await apiClient.get('/api/timeline');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.timelineData);
    }
  },

  // Pricing data
  async getPricing() {
    try {
      const data = await apiClient.get('/api/pricing');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.pricingData);
    }
  },

  // Demo data for different user types
  async getLearnerDemo() {
    try {
      const data = await apiClient.get('/api/demo/learner');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.demoData.learner);
    }
  },

  async getAdminDemo() {
    try {
      const data = await apiClient.get('/api/demo/admin');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.demoData.admin);
    }
  },

  async getMathUDemo() {
    try {
      const data = await apiClient.get('/api/demo/mathu');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.demoData.mathu);
    }
  },

  // User journeys data
  async getUserJourneys() {
    try {
      const data = await apiClient.get('/api/user-journeys');
      return data;
    } catch (error) {
      return import('../data/mockData.js').then(module => module.userJourneys);
    }
  },

  // Form submissions
  async submitContactForm(formData) {
    try {
      const response = await apiClient.post('/api/contact', formData);
      return response;
    } catch (error) {
      console.error('Contact form submission failed:', error);
      throw error;
    }
  },

  async submitBookingRequest(bookingData) {
    try {
      const response = await apiClient.post('/api/booking', bookingData);
      return response;
    } catch (error) {
      console.error('Booking request failed:', error);
      throw error;
    }
  },

  async submitProposalApproval(approvalData) {
    try {
      const response = await apiClient.post('/api/approval', approvalData);
      return response;
    } catch (error) {
      console.error('Proposal approval failed:', error);
      throw error;
    }
  }
};

// Initialize API client
const apiClient = new ApiClient();

// Export the client for direct access if needed
export default apiClient;

// Mock API responses for development
export const mockApiResponses = {
  '/api/overview': {
    totalStudents: 2547,
    completionRate: 94.2,
    satisfactionScore: 98,
    systemUptime: 99.8,
    supportResponse: '2 hours',
    costSavings: '75%',
    efficiencyGain: '60%',
    complianceScore: 100
  },

  '/api/contact': {
    success: true,
    message: 'Thank you for your inquiry. We will contact you within 24 hours.',
    reference: 'SAGMA-2024-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  },

  '/api/booking': {
    success: true,
    message: 'Your strategy session has been booked successfully.',
    meetingId: 'meet-' + Math.random().toString(36).substr(2, 9),
    calendarLink: 'https://calendar.edusyms.com/meet/' + Math.random().toString(36).substr(2, 9)
  },

  '/api/approval': {
    success: true,
    message: 'Proposal approval submitted successfully.',
    approvalId: 'approval-' + Math.random().toString(36).substr(2, 9),
    nextSteps: [
      'Project team will contact you within 48 hours',
      'Detailed project plan will be prepared',
      'Kick-off meeting will be scheduled'
    ]
  }
};

// Utility function to simulate API delays
export const simulateApiDelay = (ms = 1000) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Error handling utility
export const handleApiError = (error, fallbackData = null) => {
  console.error('API Error:', error);
  
  // You could implement different error handling strategies here:
  // - Show user-friendly error messages
  // - Fall back to cached data
  // - Retry the request
  // - Use mock data
  
  if (fallbackData) {
    console.warn('Using fallback data due to API error');
    return fallbackData;
  }
  
  throw error;
};

// Request interceptor for logging
export const logApiRequest = (endpoint, options) => {
  console.log(`API Request: ${options.method || 'GET'} ${endpoint}`, options);
};

// Response interceptor for logging
export const logApiResponse = (endpoint, response) => {
  console.log(`API Response: ${endpoint}`, response);
};
