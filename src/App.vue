<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary" v-if="isLoggedIn">
      <div class="container">
        <a class="navbar-brand" href="#">Task Manager</a>
        <div class="navbar-nav ms-auto">
          <span class="navbar-text text-white me-3">{{ userName }}</span>
          <button class="btn btn-outline-light btn-sm" @click="handleLogout">
            Logout
          </button>
        </div>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<script>
import auth from './services/auth'

export default {
  name: 'App',
  data() {
    return {
      isLoggedIn: auth.isAuthenticated(),
      userName: localStorage.getItem('user') || ''
    }
  },
  watch: {
    '$route'() {
      this.isLoggedIn = auth.isAuthenticated()
      this.userName = localStorage.getItem('user') || ''
    }
  },
  methods: {
    handleLogout() {
      auth.logout().finally(() => {
        auth.removeToken()
        this.isLoggedIn = false
        this.$router.push({ name: 'Login' })
      })
    }
  }
}
</script>
