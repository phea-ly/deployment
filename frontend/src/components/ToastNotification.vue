<template>
  <!-- Teleport renders this outside the normal DOM tree, at the body level -->
  <!-- This prevents z-index and overflow issues from parent elements -->
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="toast" :class="['toast', `toast--${toast.type}`]">
        {{ toast.message }}
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/userStore'

const store = useUserStore()
// storeToRefs keeps the reactive references — plain destructuring would lose reactivity
const { toast } = storeToRefs(store)
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 14px 20px;
  border-radius: 8px;
  color: #fff;
  font-weight: 500;
  font-size: 0.95rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 9999;
  max-width: 360px;
}

.toast--success { background-color: #22c55e; }
.toast--error   { background-color: #ef4444; }

/* Slide-up + fade animation */
.toast-enter-active, .toast-leave-active {
  transition: all 0.35s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
