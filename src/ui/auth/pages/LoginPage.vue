<template>
  <div>
    <LoginForm />
  </div>
</template>

<script setup lang="ts">
// import type { Store } from '@/domain/stores/store'
import LoginForm from '@/ui/auth/components/LoginForm.vue'
// import { inject, watch } from 'vue'
// import { useRouter } from 'vue-router'

// const store = inject<Store>('store')!
// const { auth } = store.auth

// const router = useRouter()
// watch(auth, () => {
//   if (auth.value?.id) {
//     router.push({
//       name: 'pokemons',
//     })
//   }
// })
</script>

<style lang="scss" scoped></style>
