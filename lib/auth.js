import api from "./api";

export const authApi = {
  register: async (userData) => {
    const response = await api.post("/api/auth/register", userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/api/auth/login", credentials);
    return response.data; // cookies are set automatically
  },

  logout: async () => {
    await api.post("/api/auth/logout"); // server clears cookies
  },

  getUser: async () => {
    const response = await api.get("/api/auth/get-user");
    return response.data;
  },

  refreshToken: async () => {
    // You usually don’t need this manually — interceptor handles it
    const response = await api.post("/api/auth/refresh-access-token");
    return response.data;
  }
};
export const eventApi = {
  createEvent: async (eventData) => {
    const response = await api.post('/api/event/create-event', eventData)
    return response.data
  },

  getEvents: async () => {
    const response = await api.get('/api/event/get-events')
    return response.data.data
  },

  getAllEvents: async () => {
    const response = await api.get('/api/event/get-all-events')
    return response.data
  },

  updateEvent: async (eventId, eventData) => {
    const response = await api.put(`/api/event/update-event/${eventId}`, eventData)
    return response.data
  },

  deleteEvent: async (eventId) => {
    const response = await api.delete(`/api/event/delete-event/${eventId}`)
    return response.data
  },

  enableSwap: async (eventId) => {
    const response = await api.put(`/api/event/enable-swap/${eventId}`)
    return response.data
  },

  disableSwap: async (eventId) => {
    const response = await api.put(`/api/event/disable-swap/${eventId}`)
    return response.data
  }
}

export const swapApi = {
  getSwappableSlots: async () => {
    const response = await api.get('/api/swappable-slots')
    return response.data.data
  },

  requestSwap: async (swapData) => {
    const response = await api.post('/api/swap-request', swapData)
    return response.data.data
  },

  responseSwap: async (swapId, response) => {
    const res = await api.put(`/api/swap-response/${swapId}`,  response )
    return res.data
  },

  getIncomingSwaps: async () => {
    const response = await api.get('/api/incoming-swaps')
    return response.data.data
  },

  getOutgoingSwaps: async () => {
    const response = await api.get('/api/outgoing-swaps')
    return response.data.data
  }
}