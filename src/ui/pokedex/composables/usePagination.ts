import { ref, computed, type ComputedRef } from 'vue'

export function usePagination(totalItems: ComputedRef<number>, itemsPerPage = 10) {
  const currentPage = ref(1)

  const totalPages = computed(() => Math.ceil(totalItems.value / itemsPerPage))

  const canGoNext = computed(() => currentPage.value < totalPages.value)
  const canGoPrevious = computed(() => currentPage.value > 1)

  function goNext() {
    if (canGoNext.value) currentPage.value++
  }

  function goPrevious() {
    if (canGoPrevious.value) currentPage.value--
  }

  function resetPagination() {
    currentPage.value = 1
  }

  return {
    currentPage,
    totalPages,
    goNext,
    goPrevious,
    canGoNext,
    canGoPrevious,
    resetPagination,
  }
}
