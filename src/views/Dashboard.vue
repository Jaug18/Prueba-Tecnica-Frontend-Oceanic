<script setup lang="ts">
// Componentes del dashboard
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import StatsCard from '@/components/dashboard/StatsCard.vue'
import BarChart from '@/components/dashboard/BarChart.vue'
import PieChart from '@/components/dashboard/PieChart.vue'

// Iconos
import { DollarSign, TrendingUp, Wallet } from 'lucide-vue-next'
</script>

<template>
  <DashboardLayout v-slot="{ currentSection }">
    <div class="space-y-6">
      
      <!-- Sección: Dashboard Principal -->
      <div v-if="currentSection === 'Dashboard'" class="space-y-6">
        
        <!-- Encabezado -->
        <div class="animate-fade-in">
          <h1 class="text-3xl font-bold tracking-tight">
            Hola Tomas Pineda, Bienvenido a Oceanic
          </h1>
          <p class="text-muted-foreground mt-2">
            Aquí tienes un resumen de tu actividad hoy
          </p>
        </div>

        <!-- Tarjetas de estadísticas -->
        <div class="grid gap-6 md:grid-cols-3">
          <StatsCard
            title="Ventas"
            today-label="Hoy"
            :today-value="112050"
            month-label="Mes"
            :month-value="8112813"
            :icon="DollarSign"
            variant="success"
            :trend="12"
          />

          <StatsCard
            title="Recaudos"
            today-label="Hoy"
            :today-value="112050"
            month-label="Mes"
            :month-value="8112813"
            :icon="TrendingUp"
            variant="info"
            :trend="8"
          />

          <StatsCard
            title="Gastos"
            today-label="Total"
            :today-value="112050"
            month-label="Ingresos"
            :month-value="8112813"
            :icon="Wallet"
            variant="warning"
            :trend="-3"
          />
        </div>

        <!-- Gráficos -->
        <div class="grid gap-6 md:grid-cols-2">
          <!-- Gráfico de barras -->
          <BarChart
            title="Cuentas por cobrar"
            :labels="['Total', 'Vencida', 'Sin vencer']"
            :data="[46.7, 42.3, 24.1]"
            :background-color="['#3b82f6', '#ef4444', '#10b981']"
            :border-color="['#2563eb', '#dc2626', '#059669']"
            :previous-data="[43.5, 38.2, 22.8]"
          />

          <!-- Gráfico circular -->
          <PieChart
            title="Balance"
            :labels="['Activo', 'Pasivo', 'Patrimonio']"
            :data="[65, 20, 15]"
            :background-color="['#3b82f6', '#f59e0b', '#10b981']"
            :border-color="['#2563eb', '#d97706', '#059669']"
            :previous-data="[62, 22, 16]"
          />
        </div>
      </div>

      <!-- Otras secciones (en desarrollo) -->
      <div v-else class="flex items-center justify-center min-h-[60vh]">
        <div class="text-center space-y-4">
          <div class="text-6xl">🚧</div>
          <h2 class="text-2xl font-bold">{{ currentSection }}</h2>
          <p class="text-muted-foreground">
            Próximamente trabajaremos en esta sección
          </p>
        </div>
      </div>

    </div>
  </DashboardLayout>
</template>
