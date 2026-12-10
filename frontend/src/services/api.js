import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Complaint API functions
export const complaintAPI = {

  // Submit a complaint
  create: async (complaintData) => {
    const response = await API.post("/complaints/", complaintData);
    return response.data;
  },

  // Retrieve all complaints
  getAll: async () => {
    const response = await API.get("/complaints/");
    return response.data;
  },

  // Retrieve one complaint
  getById: async (id) => {
    const response = await API.get(`/complaints/${id}`);
    return response.data;
  },

  // Update complaint status
  updateStatus: async (id, status) => {
    const response = await API.patch(
      `/complaints/${id}/status`,
      { status }
    );
    return response.data;
  },

  // Delete complaint
  delete: async (id) => {
    const response = await API.delete(`/complaints/${id}`);
    return response.data;
  },
};

export default API;
export const assistantAPI = {
  chat: async (message) => {
    const response = await API.post("/assistant/chat", {
      message,
    });

    return response.data;
  },
};