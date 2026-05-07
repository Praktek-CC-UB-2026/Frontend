<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Daftar Task</h2>
      <button class="btn btn-success" @click="showCreateModal">
        + Tambah Task
      </button>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="tasks.length === 0" class="text-center py-5">
      <p class="text-muted">Belum ada task. Klik "Tambah Task" untuk membuat task baru.</p>
    </div>

    <div v-else class="row">
      <div class="col-md-6 col-lg-4 mb-3" v-for="task in tasks" :key="task.id">
        <div class="card task-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h5 class="card-title mb-0">{{ task.title }}</h5>
              <span class="badge" :class="'badge-' + task.status">
                {{ formatStatus(task.status) }}
              </span>
            </div>
            <p class="card-text text-muted">{{ task.description || '-' }}</p>
          </div>
          <div class="card-footer bg-transparent">
            <div class="btn-group btn-group-sm w-100">
              <button class="btn btn-outline-primary" @click="showEditModal(task)">
                Edit
              </button>
              <button class="btn btn-outline-danger" @click="handleDelete(task.id)">
                Hapus
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="taskModal"
      tabindex="-1"
      ref="taskModal"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Edit Task' : 'Tambah Task' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form @submit.prevent="handleSubmit">
            <div class="modal-body">
              <div v-if="formError" class="alert alert-danger">
                {{ formError }}
              </div>

              <div class="mb-3">
                <label class="form-label">Judul</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="form.title"
                  required
                  placeholder="Judul task"
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Deskripsi</label>
                <textarea
                  class="form-control"
                  v-model="form.description"
                  rows="3"
                  placeholder="Deskripsi task (opsional)"
                ></textarea>
              </div>

              <div class="mb-3" v-if="isEditing">
                <label class="form-label">Status</label>
                <select class="form-select" v-model="form.status">
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                Batal
              </button>
              <button type="submit" class="btn btn-primary" :disabled="formLoading">
                {{ formLoading ? 'Menyimpan...' : 'Simpan' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import taskService from '../services/task'

export default {
  name: 'TaskList',
  data() {
    return {
      tasks: [],
      loading: true,
      form: {
        title: '',
        description: '',
        status: 'pending'
      },
      isEditing: false,
      editingId: null,
      formLoading: false,
      formError: '',
      modal: null
    }
  },
  mounted() {
    this.fetchTasks()
  },
  methods: {
    fetchTasks() {
      this.loading = true
      taskService.getAll()
        .then(response => {
          this.tasks = response.data.data || response.data
        })
        .catch(() => {
          this.tasks = []
        })
        .finally(() => {
          this.loading = false
        })
    },

    getModal() {
      if (!this.modal) {
        this.modal = new window.bootstrap.Modal(this.$refs.taskModal)
      }
      return this.modal
    },

    showCreateModal() {
      this.isEditing = false
      this.editingId = null
      this.form = { title: '', description: '', status: 'pending' }
      this.formError = ''
      this.getModal().show()
    },

    showEditModal(task) {
      this.isEditing = true
      this.editingId = task.id
      this.form = {
        title: task.title,
        description: task.description || '',
        status: task.status
      }
      this.formError = ''
      this.getModal().show()
    },

    handleSubmit() {
      this.formLoading = true
      this.formError = ''

      var promise
      if (this.isEditing) {
        promise = taskService.update(this.editingId, this.form)
      } else {
        promise = taskService.create(this.form)
      }

      promise
        .then(() => {
          this.getModal().hide()
          this.fetchTasks()
        })
        .catch(err => {
          if (err.response && err.response.data) {
            this.formError = err.response.data.message || 'Gagal menyimpan task'
          } else {
            this.formError = 'Terjadi kesalahan jaringan'
          }
        })
        .finally(() => {
          this.formLoading = false
        })
    },

    handleDelete(id) {
      if (!confirm('Yakin ingin menghapus task ini?')) return

      taskService.delete(id)
        .then(() => {
          this.fetchTasks()
        })
        .catch(() => {
          alert('Gagal menghapus task')
        })
    },

    formatStatus(status) {
      var labels = {
        pending: 'Pending',
        in_progress: 'In Progress',
        done: 'Done'
      }
      return labels[status] || status
    }
  }
}
</script>
