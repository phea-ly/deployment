<template>
  <div class="page">
    <!-- ─── Header ─────────────────────────────────────────────────────────── -->
    <div class="page__header">
      <div>
        <h1 class="page__title">👤 User Management</h1>
        <p class="page__subtitle">{{ store.totalUsers }} users total</p>
      </div>
      <button class="btn btn--primary" @click="openCreateForm">
        + Add User
      </button>
    </div>

    <!-- ─── Search bar ─────────────────────────────────────────────────────── -->
    <div class="search-bar">
      <input
        v-model="searchInput"
        type="text"
        placeholder="🔍 Search by name or email..."
        @input="handleSearch"
      />
    </div>

    <!-- ─── Error banner ───────────────────────────────────────────────────── -->
    <div v-if="store.error && !store.isLoading" class="error-banner">
      ⚠️ {{ store.error }}
    </div>

    <!-- ─── User table ─────────────────────────────────────────────────────── -->
    <!-- We pass the 'edit' event up and handle it here in the view -->
    <UserTable @edit="openEditForm" />

    <!-- ─── Pagination ─────────────────────────────────────────────────────── -->
    <PaginationBar />

    <!-- ─── User form modal ────────────────────────────────────────────────── -->
    <!-- v-if unmounts the form when closed, resetting all its state -->
    <UserForm
      v-if="showForm"
      :edit-user="selectedUser"
      @close="closeForm"
    />

    <!-- ─── Toast notifications ────────────────────────────────────────────── -->
    <ToastNotification />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/userStore'
import UserTable from '../components/UserTable.vue'
import UserForm from '../components/UserForm.vue'
import PaginationBar from '../components/PaginationBar.vue'
import ToastNotification from '../components/ToastNotification.vue'

const store = useUserStore()

// ─── Form modal state ─────────────────────────────────────────────────────────
const showForm = ref(false)
const selectedUser = ref(null)  // null = create mode, object = edit mode

const openCreateForm = () => {
  selectedUser.value = null
  showForm.value = true
}

const openEditForm = (user) => {
  selectedUser.value = user
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  selectedUser.value = null
}

// ─── Search ────────────────────────────────────────────────────────────────────
const searchInput = ref('')
let searchTimer = null  // For debouncing

// Debounce: wait 400ms after the user stops typing before firing the API call
// This prevents a new request on every single keystroke
const handleSearch = () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    store.setSearch(searchInput.value)
  }, 400)
}

// Load users when the page first appears
onMounted(() => {
  store.fetchUsers()
})
</script>

<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 20px;
}

.page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.page__title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
}

.page__subtitle {
  font-size: 0.875rem;
  color: #94a3b8;
  margin-top: 4px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}
.btn--primary { background: #6366f1; color: #fff; }
.btn--primary:hover { background: #4f46e5; }

.search-bar {
  margin-bottom: 20px;
}

.search-bar input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.search-bar input:focus { border-color: #6366f1; }

.error-banner {
  background: #fee2e2;
  color: #b91c1c;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 0.9rem;
}
</style>
