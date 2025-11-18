<script setup lang="ts">
import { ref } from 'vue'
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import AppSidebar from './AppSidebar.vue'

// Estado de la sección activa
const currentSection = ref('Dashboard')

// Función para actualizar la sección actual
const handleSectionChange = (section: string) => {
  currentSection.value = section
}
</script>

<template>
  <SidebarProvider class="flex h-screen overflow-hidden">
    <AppSidebar @section-change="handleSectionChange" class="fixed left-0 top-0 h-screen" />
    <SidebarInset class="flex-1 overflow-auto">
      <!-- Header con trigger del sidebar - Sticky -->
      <header class="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 shadow-md">
        <div class="flex items-center gap-2">
          <SidebarTrigger class="-ml-1" />
          <div class="h-4 w-px bg-border" />
          <h1 class="text-lg font-semibold">{{ currentSection }}</h1>
        </div>
      </header>
      
      <!-- Contenido principal -->
      <main class="flex flex-1 flex-col gap-4 p-4 pb-8">
        <slot :current-section="currentSection" />
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
