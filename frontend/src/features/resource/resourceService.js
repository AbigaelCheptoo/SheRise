import axios from "axios";

const API_URL = "http://localhost:5000/resources/";

// Get all resources
const getResources = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Create a new resource
const createResource = async (resourceData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, resourceData, config);
  return response.data;
};

// Delete a resource
const deleteResource = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(API_URL + id, config);
  return response.data;
};

const resourceService = {
  getResources,
  createResource,
  deleteResource,
};

export default resourceService;
