<template>
  <!-- Modal overlay — clicking outside closes the form -->
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal__header">
        <!-- Title changes based on whether we're editing or creating -->
        <h2>{{ isEditing ? 'Edit User' : 'Add New User' }}</h2>
        <button class="btn-icon" @click="$emit('close')" aria-label="Close">✕</button>
      </div>

      <form @submit.prevent="handleSubmit" novalidate>
        <!-- Name Field -->
        <div class="form-group">
          <label for="name">Name <span class="required">*</span></label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="e.g. Alice Johnson"
            :class="{ 'input-error': errors.name }"
          />
          <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
        </div>

        <!-- Email Field -->
        <div class="form-group">
          <label for="email">Email <span class="required">*</span></label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="e.g. alice@example.com"
            :class="{ 'input-error': errors.email }"
          />
          <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
        </div>

        <!-- Role Field -->
        <div class="form-group">
          <label for="role">Role <span class="required">*</span></label>
          <select
            id="role"
            v-model="form.role"
            :class="{ 'input-error': errors.role }"
          >
            <option value="" disabled>Select a role</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
          <span v-if="errors.role" class="error-msg">{{ errors.role }}</span>
        </div>

        <!-- Form Actions -->
        <div class="form-actions">
          <button type="button" class="btn btn--secondary" @click="$emit('close')">
            Cancel
          </button>
          <button type="submit" class="btn btn--primary" :disabled="store.isLoading">
            {{ store.isLoading ? 'Saving...' : (isEditing ? 'Update User' : 'Create User') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/userStore'

// Props passed from the parent (UsersView)
const props = defineProps({
  // If editUser is set, we are in edit mode; otherwise create mode
  editUser: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const store = useUserStore()

// True if we received a user to edit
const isEditing = computed(() => !!props.editUser)

// Reactive form state
const form = ref({ name: '', email: '', role: '' })
const errors = ref({ name: '', email: '', role: '' })

// If editing, pre-fill the form with the user's existing data
onMounted(() => {
  if (props.editUser) {
    form.value = { ...props.editUser }
  }
})

// ─── Client-side validation ───────────────────────────────────────────────────
// We validate here to give instant feedback without a round-trip to the server.
// The server ALSO validates — never trust only the client.
const validate = () => {
  errors.value = { name: '', email: '', role: '' }
  let valid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'Name is required'
    valid = false
  } else if (form.value.name.trim().length < 2) {
    errors.value.name = 'Name must be at least 2 characters'
    valid = false
  }

  if (!form.value.email.trim()) {
    errors.value.email = 'Email is required'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Enter a valid email address'
    valid = false
  }

  if (!form.value.role) {
    errors.value.role = 'Please select a role'
    valid = false
  }

  return valid
}

// Handle form submission
const handleSubmit = async () => {
  if (!validate()) return  // Stop if validation fails

  let success
  if (isEditing.value) {
    success = await store.updateUser(props.editUser.id, form.value)
  } else {
    success = await store.createUser(form.value)
  }

  // Close the modal only if the API call succeeded
  if (success) emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.modal {
  background: #fff;
  border-radius: 12px;
  padding: 28px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.modal__header h2 {
  font-size: 1.25rem;
  color: #1e293b;
}

.btn-icon {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  color: #94a3b8;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}
.btn-icon:hover { background: #f1f5f9; }

.form-group {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.required { color: #ef4444; }

input, select {
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: border-color 0.2s;
  outline: none;
}
input:focus, select:focus { border-color: #6366f1; }
.input-error { border-color: #ef4444 !important; }

.error-msg {
  font-size: 0.8rem;
  color: #ef4444;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}
.btn--primary { background: #6366f1; color: #fff; }
.btn--primary:hover:not(:disabled) { background: #4f46e5; }
.btn--primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn--secondary { background: #f1f5f9; color: #374151; }
.btn--secondary:hover { background: #e2e8f0; }
</style>
