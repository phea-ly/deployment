<template>
  <div class="table-wrapper">
    <!-- Loading skeleton -->
    <div v-if="store.isLoading" class="loading">
      <div v-for="n in 5" :key="n" class="skeleton-row"></div>
    </div>

    <!-- Empty state -->
    <div v-else-if="!store.hasUsers" class="empty-state">
      <p>{{ store.searchQuery ? 'No users match your search.' : 'No users yet. Add one to get started!' }}</p>
    </div>

    <!-- Data table -->
    <table v-else class="table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in store.users" :key="user.id" class="table-row">
          <td class="td-id">{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td class="td-email">{{ user.email }}</td>
          <td>
            <!-- Role badge with color based on role type -->
            <span :class="['badge', `badge--${user.role}`]">
              {{ user.role }}
            </span>
          </td>
          <td class="td-actions">
            <button
              class="btn-action btn-action--edit"
              @click="$emit('edit', user)"
              title="Edit user"
            >
              ✏️ Edit
            </button>
            <button
              class="btn-action btn-action--delete"
              @click="confirmDelete(user)"
              title="Delete user"
            >
              🗑️ Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Confirm delete dialog -->
    <div v-if="userToDelete" class="modal-overlay" @click.self="userToDelete = null">
      <div class="confirm-dialog">
        <h3>Delete User?</h3>
        <p>Are you sure you want to delete <strong>{{ userToDelete.name }}</strong>? This cannot be undone.</p>
        <div class="confirm-actions">
          <button class="btn btn--secondary" @click="userToDelete = null">Cancel</button>
          <button class="btn btn--danger" @click="handleDelete">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/userStore'

defineEmits(['edit'])

const store = useUserStore()

// Hold the user selected for deletion (null = dialog hidden)
const userToDelete = ref(null)

const confirmDelete = (user) => {
  userToDelete.value = user
}

const handleDelete = async () => {
  await store.deleteUser(userToDelete.value.id)
  userToDelete.value = null
}
</script>

<style scoped>
.table-wrapper {
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

thead {
  background: #f8fafc;
}

th {
  padding: 14px 16px;
  text-align: left;
  font-weight: 600;
  color: #475569;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e2e8f0;
}

td {
  padding: 14px 16px;
  color: #334155;
  border-bottom: 1px solid #f1f5f9;
}

.table-row:last-child td { border-bottom: none; }
.table-row:hover { background: #f8fafc; }

.td-id    { color: #94a3b8; font-size: 0.85rem; }
.td-email { color: #64748b; }

.td-actions {
  display: flex;
  gap: 8px;
}

/* Role badges */
.badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}
.badge--admin  { background: #fee2e2; color: #b91c1c; }
.badge--editor { background: #fef3c7; color: #92400e; }
.badge--viewer { background: #dbeafe; color: #1d4ed8; }

/* Action buttons */
.btn-action {
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-action--edit   { background: #ede9fe; color: #6d28d9; }
.btn-action--edit:hover { background: #ddd6fe; }
.btn-action--delete { background: #fee2e2; color: #b91c1c; }
.btn-action--delete:hover { background: #fecaca; }

/* Loading skeleton */
.loading { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.skeleton-row {
  height: 52px;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Empty state */
.empty-state {
  padding: 60px 20px;
  text-align: center;
  color: #94a3b8;
}

/* Confirm dialog */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.confirm-dialog {
  background: #fff;
  border-radius: 12px;
  padding: 28px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.confirm-dialog h3 { margin-bottom: 12px; font-size: 1.1rem; color: #1e293b; }
.confirm-dialog p  { color: #64748b; line-height: 1.5; margin-bottom: 24px; }

.confirm-actions { display: flex; gap: 12px; justify-content: flex-end; }

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}
.btn--secondary { background: #f1f5f9; color: #374151; }
.btn--secondary:hover { background: #e2e8f0; }
.btn--danger { background: #ef4444; color: #fff; }
.btn--danger:hover { background: #dc2626; }
</style>
