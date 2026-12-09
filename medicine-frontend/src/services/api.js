
// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:8080/api',
//   headers: {
//     'Content-Type': 'application/json'
//   }
// });

// // Automatically attach the login token to protected API requests.
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('accessToken');

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default api;


import axios from 'axios';

const api = axios.create({
  baseURL: 'https://medifind-project-backend.onrender.com/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically attach the login token to protected API requests.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;