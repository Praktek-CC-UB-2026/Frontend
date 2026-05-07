import api from './api'

export default {
  getAll() {
    return api.get('/tasks')
  },

  get(id) {
    return api.get('/tasks/' + id)
  },

  create(data) {
    return api.post('/tasks', data)
  },

  update(id, data) {
    return api.put('/tasks/' + id, data)
  },

  delete(id) {
    return api.delete('/tasks/' + id)
  }
}
