
const API_URL = `${import.meta.env.VITE_API_URL}/admin`;

// Get Authentication Headers
const getHeaders = () => {
  const token = localStorage.getItem('eventify-token');

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };
};

// Handle API Response
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.');
  }

  return data;
};

// Get Admin Dashboard
export const getAdminDashboard = async () => {
  const response = await fetch(`${API_URL}/dashboard`, {
    headers: getHeaders()
  });

  return handleResponse(response);
};

// Get All Users
export const getAllUsers = async () => {
  const response = await fetch(`${API_URL}/users`, {
    headers: getHeaders()
  });

  return handleResponse(response);
};

// Update User Role
export const updateUserRole = async (id, role) => {
  const response = await fetch(`${API_URL}/users/${id}/role`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ role })
  });

  return handleResponse(response);
};

// Delete User
export const deleteUser = async (id) => {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });

  return handleResponse(response);
};
