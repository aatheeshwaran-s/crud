const API_URL = 'http://localhost:5000/api/auth';

const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

const parseResponse = async (response, fallbackMessage) => {
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || fallbackMessage);
    }
    return data;
  }

  const text = await response.text();
  const trimmedText = text.trim();
  const shortText = trimmedText.slice(0, 120);

  if (!response.ok) {
    throw new Error(shortText || fallbackMessage);
  }

  throw new Error('API returned a non-JSON response. Please make sure the backend server is running on port 5000.');
};

export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return parseResponse(response, 'Registration failed');
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return parseResponse(response, 'Login failed');
};

export const fetchUsers = async (token) => {
  const response = await fetch(`${API_URL}/users`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });
  return parseResponse(response, 'Failed to fetch users');
};

export const deleteUserById = async (userId, token) => {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  return parseResponse(response, 'Failed to delete user');
};
