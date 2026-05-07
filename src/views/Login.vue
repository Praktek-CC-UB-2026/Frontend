<template>
  <div class="container">
    <div class="row justify-content-center mt-5">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow">
          <div class="card-body p-4">
            <h3 class="text-center mb-4">Login</h3>

            <div v-if="error" class="alert alert-danger">
              {{ error }}
            </div>

            <form @submit.prevent="handleLogin">
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input
                  type="email"
                  class="form-control"
                  v-model="form.email"
                  required
                  placeholder="email@example.com"
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Password</label>
                <input
                  type="password"
                  class="form-control"
                  v-model="form.password"
                  required
                  placeholder="Password"
                />
              </div>

              <button
                type="submit"
                class="btn btn-primary w-100"
                :disabled="loading"
              >
                {{ loading ? 'Loading...' : 'Login' }}
              </button>
            </form>

            <p class="text-center mt-3 mb-0">
              Belum punya akun?
              <router-link to="/register">Register</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import auth from '../services/auth'

export default {
  name: 'Login',
  data() {
    return {
      form: {
        email: '',
        password: ''
      },
      loading: false,
      error: ''
    }
  },
  methods: {
    handleLogin() {
      this.loading = true
      this.error = ''

      auth.login(this.form)
        .then(response => {
          auth.setToken(response.data.token)
          localStorage.setItem('user', response.data.user.name)
          this.$router.push({ name: 'Tasks' })
        })
        .catch(err => {
          if (err.response && err.response.data) {
            this.error = err.response.data.message || 'Login gagal'
          } else {
            this.error = 'Terjadi kesalahan jaringan'
          }
        })
        .finally(() => {
          this.loading = false
        })
    }
  }
}
</script>
