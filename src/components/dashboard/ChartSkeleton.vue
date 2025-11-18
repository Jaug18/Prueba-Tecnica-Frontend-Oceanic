<script setup lang="ts">
interface Props {
  type?: 'bar' | 'pie'
}

withDefaults(defineProps<Props>(), {
  type: 'bar'
})
</script>

<template>
  <div class="rounded-xl border bg-card p-6 shadow-sm animate-pulse">
    <!-- Título skeleton -->
    <div class="mb-6 space-y-2">
      <div class="h-6 bg-muted rounded w-1/3"></div>
      <div class="h-4 bg-muted rounded w-1/4"></div>
    </div>

    <!-- Gráfico skeleton -->
    <div v-if="type === 'bar'" class="h-64 w-full flex items-end gap-2 px-4">
      <div 
        v-for="i in 3" 
        :key="i" 
        class="flex-1 bg-gradient-to-t from-muted to-muted/50 rounded-t-lg"
        :style="{ height: `${Math.random() * 60 + 40}%` }"
      ></div>
    </div>

    <div v-else class="h-64 w-full flex items-center justify-center">
      <div class="w-48 h-48 rounded-full bg-muted relative overflow-hidden">
        <div class="absolute inset-8 rounded-full bg-card"></div>
      </div>
    </div>

    <!-- Leyenda skeleton -->
    <div class="mt-6 space-y-3">
      <div 
        v-for="i in 3" 
        :key="i" 
        class="h-10 bg-muted rounded-lg"
      ></div>
    </div>
  </div>
</template>
