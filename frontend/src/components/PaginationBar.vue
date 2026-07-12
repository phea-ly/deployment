<template>
  <div v-if="pagination.totalPages > 1" class="pagination">
    <!-- Summary text: "Showing 1–10 of 45 users" -->
    <span class="pagination__info">
      Showing {{ rangeStart }}–{{ rangeEnd }} of {{ pagination.total }} users
    </span>

    <div class="pagination__controls">
      <!-- Previous button -->
      <button
        class="page-btn"
        :disabled="pagination.page === 1"
        @click="store.goToPage(pagination.page - 1)"
      >
        ← Prev
      </button>

      <!-- Page number buttons -->
      <button
        v-for="page in visiblePages"
        :key="page"
        class="page-btn"
        :class="{ 'page-btn--active': page === pagination.page }"
        @click="store.goToPage(page)"
      >
        {{ page }}
      </button>

      <!-- Next button -->
      <button
        class="page-btn"
        :disabled="pagination.page === pagination.totalPages"
        @click="store.goToPage(pagination.page + 1)"
      >
        Next →
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/userStore'

const store = useUserStore()
const { pagination } = storeToRefs(store)

// Calculate the "Showing X–Y of Z" range
const rangeStart = computed(() =>
  (pagination.value.page - 1) * pagination.value.limit + 1
)
const rangeEnd = computed(() =>
  Math.min(pagination.value.page * pagination.value.limit, pagination.value.total)
)

// Show a window of up to 5 page buttons, centred on the current page
const visiblePages = computed(() => {
  const { page, totalPages } = pagination.value
  const windowSize = 5
  let start = Math.max(1, page - Math.floor(windowSize / 2))
  let end = start + windowSize - 1

  if (end > totalPages) {
    end = totalPages
    start = Math.max(1, end - windowSize + 1)
  }

  const pages = []
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.pagination__info {
  font-size: 0.875rem;
  color: #64748b;
}

.pagination__controls {
  display: flex;
  gap: 6px;
}

.page-btn {
  padding: 7px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #fff;
  color: #374151;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.15s;
}
.page-btn:hover:not(:disabled):not(.page-btn--active) {
  background: #f1f5f9;
}
.page-btn--active {
  background: #6366f1;
  color: #fff;
  border-color: #6366f1;
}
.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
