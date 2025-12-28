import api from './axios'

export const loginApi = data => api.post('/login', data)
export const registerApi = data => api.post('/register', data)
export const userApi = () => api.get('/user')
export const logoutApi = () => api.post('/logout')
