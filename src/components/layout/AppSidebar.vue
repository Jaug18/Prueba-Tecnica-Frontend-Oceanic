<script setup lang="ts">
import { ref } from 'vue'
import { 
  Home, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Settings, 
  User, 
  LogOut, 
  Moon, 
  Sun, 
  ChevronUp 
} from 'lucide-vue-next'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarFooter,
  SidebarRail,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const emit = defineEmits<{ sectionChange: [section: string] }>()

const isDark = ref(false)
const activeSection = ref('Dashboard')

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}

const setActiveSection = (title: string) => {
  activeSection.value = title
  emit('sectionChange', title)
}

const menuItems = [
  { title: 'Dashboard', url: '#dashboard', icon: Home, badge: null },
  { title: 'Ventas', url: '#ventas', icon: DollarSign, badge: 12 },
  { title: 'Finanzas', url: '#finanzas', icon: TrendingUp, badge: null },
  { title: 'Reportes', url: '#reportes', icon: FileText, badge: 3 },
  { title: 'Configuración', url: '#configuracion', icon: Settings, badge: null },
]
</script>

<template>
  <Sidebar collapsible="icon" class="border-r">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg">
            <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-semibold">Oceanic ERP</span>
              <span class="truncate text-xs text-sidebar-foreground/70">Sistema de Gestión</span>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Menú Principal</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in menuItems" :key="item.title">
              <SidebarMenuButton :is-active="activeSection === item.title" as-child>
                <a 
                  :href="item.url"
                  @click.prevent="setActiveSection(item.title)"
                  class="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-all duration-200"
                  :class="activeSection === item.title ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-sidebar-accent'"
                >
                  <component :is="item.icon" class="size-4" />
                  <span class="flex-1">{{ item.title }}</span>
                  <SidebarMenuBadge v-if="item.badge" class="ml-auto bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full animate-pulse">
                    {{ item.badge }}
                  </SidebarMenuBadge>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter class="border-t">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton @click="toggleTheme">
            <component :is="isDark ? Sun : Moon" class="size-4" />
            <span>{{ isDark ? 'Modo Claro' : 'Modo Oscuro' }}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <SidebarMenuButton size="lg">
                <div class="flex aspect-square size-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white font-semibold shadow-md">
                  JG
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-semibold">Tomas Pineda</span>
                  <span class="truncate text-xs text-sidebar-foreground/70">Administrador</span>
                </div>
                <ChevronUp class="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" class="w-56">
              <DropdownMenuItem>
                <User class="mr-2 size-4" />
                <span>Mi Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings class="mr-2 size-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut class="mr-2 size-4" />
                <span>Cerrar Sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>

    <SidebarRail />
  </Sidebar>
</template>
