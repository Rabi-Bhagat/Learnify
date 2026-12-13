// API Configuration and Service Layer
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const getAuthToken = () => localStorage.getItem('userToken');
const getUserId = () => localStorage.getItem('userId');

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    const err = new Error(error.message || 'Something went wrong');
    err.status = response.status;
    err.data = error;
    throw err;
  }
  return response.json();
};

const normalizeCourse = (course) => ({
  ...course,
  subject: course.subject || course.category || 'Language',
  description: course.description || course.discription || '',
  level: course.level || 'All Levels',
});

// Auth API calls
export const authAPI = {
  signup: async (name, email, password) => {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(response);
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse(response);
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
    const data = await handleResponse(response);
    return {
      accessToken: data.access_token,
      refreshToken: data.referesh_token,
      userId: data.userId,
      username: data.username,
      message: data.message,
    };
  },

  resendOtp: async (email) => {
    const response = await fetch(`${API_BASE_URL}/signup/otp-resend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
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
    return { courses: (data.course || []).map(normalizeCourse) };
  },

  getCoursesByCategory: async (category) => {
    const response = await fetch(`${API_BASE_URL}/home/${category}`);
    const data = await handleResponse(response);
    return { courses: (data.course || []).map(normalizeCourse) };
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
    const userId = getUserId();
    const response = await fetch(`${API_BASE_URL}/home/${courseId}/${courseName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ userId, _userID: userId }),
    });
    return handleResponse(response);
  },

  getBookmarks: async (userName, userId) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/users/${userName}/${userId}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return handleResponse(response);
  },

  removeBookmark: async (courseId) => {
    const token = getAuthToken();
    const userId = getUserId();
    const response = await fetch(`${API_BASE_URL}/unbookmark`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ userId, id: courseId, courseId }),
    });
    return handleResponse(response);
  },

  rateCourse: async (courseId, rating) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/rating`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
    const userId = getUserId();
    const response = await fetch(`${API_BASE_URL}/home/interests/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ interests, interest: interests, userId }),
    });
    return handleResponse(response);
  },

  getPreferenceCourses: async (course = 'preferences') => {
    const token = getAuthToken();
    const userId = getUserId();
    const response = await fetch(`${API_BASE_URL}/home/${course}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ userId }),
    });
    return handleResponse(response);
  },
};

const api = {
  authAPI,
  courseAPI,
  userAPI,
};

export default api;
