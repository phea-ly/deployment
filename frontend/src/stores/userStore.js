// stores/userStore.js — Pinia store for user state
// The store is the "brain" of the frontend. It holds all user data and
// provides actions that call the API and update the state.
// Components read from the store and call its actions — they never call the API directly.

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi } from '../services/userApi'

// defineStore takes a unique ID ('users') and a setup function (like a composable)
export const useUserStore = defineStore('users', () => {

  // ─── State ───────────────────────────────────────────────────────────────────
  const users = ref([])                // Array of user objects
  const isLoading = ref(false)         // True while an API call is in-flight
  const error = ref(null)              // Holds the last error message (or null)
  const toast = ref(null)              // { message, type } for notifications
  const pagination = ref({             // Metadata from the API
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  })
  const searchQuery = ref('')          // Current search string

  // ─── Getters (computed) ───────────────────────────────────────────────────────
  // Computed values derived from state — automatically update when state changes
  const totalUsers = computed(() => pagination.value.total)
  const hasUsers = computed(() => users.value.length > 0)

  // ─── Helpers ─────────────────────────────────────────────────────────────────

  // Show a toast notification that auto-dismisses after 3 seconds
  const showToast = (message, type = 'success') => {
    toast.value = { message, type }
    setTimeout(() => { toast.value = null }, 3000)
  }

  // ─── Actions ─────────────────────────────────────────────────────────────────

  // Fetch users from the backend (respects current search and page)
  const fetchUsers = async (page = pagination.value.page) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await userApi.getAll({
        search: searchQuery.value,
        page,
        limit: pagination.value.limit,
      })
      users.value = response.data.data
      pagination.value = response.data.pagination
    } catch (err) {
      error.value = err.message
    } finally {
      // Always reset loading, whether the request succeeded or failed
      isLoading.value = false
    }
  }

  // Create a new user and refresh the list
  const createUser = async (userData) => {
    isLoading.value = true
    error.value = null
    try {
      await userApi.create(userData)
      showToast('User created successfully! 🎉')
      // Go back to page 1 to see the newest user at the top
      await fetchUsers(1)
      return true // Signal success to the component (to close the form)
    } catch (err) {
      error.value = err.message
      showToast(err.message, 'error')
      return false
    } finally {
      isLoading.value = false
    }
  }

  // Update an existing user and refresh the list
  const updateUser = async (id, userData) => {
    isLoading.value = true
    error.value = null
    try {
      await userApi.update(id, userData)
      showToast('User updated successfully! ✅')
      await fetchUsers()
      return true
    } catch (err) {
      error.value = err.message
      showToast(err.message, 'error')
      return false
    } finally {
      isLoading.value = false
    }
  }

  // Delete a user by ID and refresh the list
  const deleteUser = async (id) => {
    isLoading.value = true
    error.value = null
    try {
      await userApi.remove(id)
      showToast('User deleted successfully! 🗑️')
      // If we deleted the last item on a page, go back one page
      const newPage = users.value.length === 1 && pagination.value.page > 1
        ? pagination.value.page - 1
        : pagination.value.page
      await fetchUsers(newPage)
    } catch (err) {
      error.value = err.message
      showToast(err.message, 'error')
    } finally {
      isLoading.value = false
    }
  }

  // Update search query and re-fetch from page 1
  const setSearch = async (query) => {
    searchQuery.value = query
    await fetchUsers(1)
  }

  // Change the current page
  const goToPage = async (page) => {
    await fetchUsers(page)
  }

  return {
    // State
    users, isLoading, error, toast, pagination, searchQuery,
    // Getters
    totalUsers, hasUsers,
    // Actions
    fetchUsers, createUser, updateUser, deleteUser, setSearch, goToPage,
  }
})
