import api from './api'

export default {
  login(credentials) {
    return api.post('/login', credentials)
  },

  register(data) {
    return api.post('/register', data)
  },

  logout() {
    return api.post('/logout')
  },

  getUser() {
    return api.get('/me')
  },

  isAuthenticated() {
    return !!localStorage.getItem('token')
  },

  getToken() {
    return localStorage.getItem('token')
  },

  setToken(token) {
    localStorage.setItem('token', token)
  },

  removeToken() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}
