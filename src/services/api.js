// API Configuration and Service Layer
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('userToken');
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

// Auth API calls
export const authAPI = {
  signup: async (name, email, password) => {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await handleResponse(response);
    return data;
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse(response);
    // Backend returns access_token and referesh_token
    return {
      accessToken: data.access_token,
      refreshToken: data.referesh_token,
      userId: data.userId,
      username: data.username,
      message: data.message,
    };
  },

  verifyOtp: async (email, otp) => {
    const response = await fetch(`${API_BASE_URL}/signup/otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp }),
    });
    return handleResponse(response);
  },

  googleLogin: async (tokenId) => {
    const response = await fetch(`${API_BASE_URL}/google_login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokenId }),
    });
    return handleResponse(response);
  },

  googleSignup: async (tokenId) => {
    const response = await fetch(`${API_BASE_URL}/google_signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokenId }),
    });
    return handleResponse(response);
  },
};

// Course API calls
export const courseAPI = {
  getAllCourses: async () => {
    const response = await fetch(`${API_BASE_URL}/home/allCourses`);
    const data = await handleResponse(response);
    // Backend returns 'course' but we want 'courses'
    return { courses: data.course || [] };
  },

  getCoursesByCategory: async (category) => {
    const response = await fetch(`${API_BASE_URL}/home/${category}`);
    const data = await handleResponse(response);
    return { courses: data.course || [] };
  },

  getCourseDetails: async (courseName, courseId) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/course/${courseName}/${courseId}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return handleResponse(response);
  },

  bookmarkCourse: async (courseId, courseName) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/home/${courseId}/${courseName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  getBookmarks: async (userName, userId) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/users/${userName}/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  removeBookmark: async (courseId) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/unbookmark`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ courseId }),
    });
    return handleResponse(response);
  },

  rateCourse: async (courseId, rating) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/rating`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ courseId, rating }),
    });
    return handleResponse(response);
  },
};

// User preferences
export const userAPI = {
  savePreferences: async (interests) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/home/interests/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ interests }),
    });
    return handleResponse(response);
  },

  getPreferenceCourses: async (course) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/home/${course}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

export default {
  authAPI,
  courseAPI,
  userAPI,
};
