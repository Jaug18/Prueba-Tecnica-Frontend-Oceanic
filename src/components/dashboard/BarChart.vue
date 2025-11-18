<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import ChartSkeleton from './ChartSkeleton.vue'
import { TrendingUp, TrendingDown, DollarSign, BarChart3, AlertCircle } from 'lucide-vue-next'

// Registrar componentes
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ChartDataLabels)

// Props del componente
interface Props {
  title?: string
  labels: string[]
  data: number[]
  backgroundColor?: string[]
  borderColor?: string[]
  previousData?: number[] // Datos del período anterior para comparación
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Cuentas por cobrar',
  backgroundColor: () => ['#3b82f6', '#ef4444', '#10b981'],
  borderColor: () => ['#2563eb', '#dc2626', '#059669'],
  previousData: () => []
})

// Estado de carga
const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => isLoading.value = false, 800)
})

// Cálculos estadísticos
const statistics = computed(() => {
  const total = props.data.reduce((a, b) => a + b, 0)
  const average = total / props.data.length
  const max = Math.max(...props.data)
  const maxIndex = props.data.indexOf(max)
  const min = Math.min(...props.data)
  
  return {
    total: total.toFixed(1),
    average: average.toFixed(1),
    max: max.toFixed(1),
    maxLabel: props.labels[maxIndex],
    min: min.toFixed(1),
    range: (max - min).toFixed(1)
  }
})

// Calcular cambios vs período anterior
const dataChanges = computed(() => {
  if (!props.previousData || props.previousData.length === 0) return []
  
  return props.data.map((current, index) => {
    const previous = props.previousData[index] || 0
    if (previous === 0) return { change: 0, isPositive: true }
    
    const change = ((current - previous) / previous) * 100
    return {
      change: Math.abs(change).toFixed(1),
      isPositive: change >= 0
    }
  })
})

// Calcular porcentajes
const percentages = computed(() => {
  const total = props.data.reduce((a, b) => a + b, 0)
  return props.data.map(value => ((value / total) * 100).toFixed(1))
})

// Insight automático
const insight = computed(() => {
  const maxValue = Math.max(...props.data)
  const maxIndex = props.data.indexOf(maxValue)
  const total = props.data.reduce((a, b) => a + b, 0)
  const percentage = ((maxValue / total) * 100).toFixed(1)
  
  return {
    message: `${props.labels[maxIndex]} representa el ${percentage}% del total`,
    type: maxIndex === 1 ? 'warning' : 'info' // Si es "Vencida" mostrar warning
  }
})

// Datos del gráfico con gradientes
const chartData = computed(() => ({
  labels: props.labels,
  datasets: [{
    label: 'Millones ($)',
    data: props.data,
    backgroundColor: props.backgroundColor,
    borderColor: props.borderColor,
    borderWidth: 2,
    borderRadius: 12,
    borderSkipped: false
  }]
}))

// Opciones del gráfico
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    // Tooltip profesional
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.96)',
      padding: 14,
      titleFont: { size: 14, weight: '600', family: "'Inter', sans-serif" },
      bodyFont: { size: 13, family: "'Inter', sans-serif" },
      borderColor: 'rgba(59, 130, 246, 0.6)',
      borderWidth: 1,
      cornerRadius: 10,
      callbacks: {
        title: (context: any) => context[0].label,
        label: (context: any) => {
          const value = context.parsed.y
          const percentage = ((value / props.data.reduce((a, b) => a + b, 0)) * 100).toFixed(1)
          return `Monto: $${value.toFixed(2)}M (${percentage}%)`
        }
      }
    },
    // Data labels
    datalabels: {
      anchor: 'end',
      align: 'top',
      color: (context: any) => document.documentElement.classList.contains('dark') ? '#f3f4f6' : '#1f2937',
      font: { weight: 'bold', size: 13, family: "'Inter', sans-serif" },
      formatter: (value: number) => `$${value}M`,
      backgroundColor: (context: any) => {
        const isDark = document.documentElement.classList.contains('dark')
        return context.dataset.borderColor[context.dataIndex] + (isDark ? '40' : '20')
      },
      borderRadius: 6,
      padding: { top: 4, bottom: 4, left: 8, right: 8 }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: (context: any) => document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
        drawBorder: false
      },
      ticks: {
        color: (context: any) => document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280',
        callback: (value: any) => `$${value}M`
      }
    },
    x: {
      grid: { display: false },
      ticks: {
        color: (context: any) => document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280'
      }
    }
  },
  animation: {
    duration: 1200,
    easing: 'easeInOutQuart',
    delay: (context: any) => context.type === 'data' ? context.dataIndex * 150 : 0
  }
}))
</script>

<template>
  <!-- Loader -->
  <ChartSkeleton v-if="isLoading" type="bar" />

  <!-- Gráfico -->
  <div v-else class="chart-container">
    
    <!-- Header con insight -->
    <div class="chart-header">
      <div class="flex-1">
        <h3 class="chart-title">
          <span class="title-indicator"></span>
          {{ title }}
        </h3>
        <p class="chart-subtitle">En millones de dólares</p>
        
        <!-- Insight automático -->
        <div 
          class="insight-badge"
          :class="insight.type === 'warning' ? 'insight-warning' : 'insight-info'"
        >
          <AlertCircle class="w-3.5 h-3.5" />
          <span>{{ insight.message }}</span>
        </div>
      </div>
      <div class="chart-icon">
        <BarChart3 class="w-5 h-5 text-blue-500" />
      </div>
    </div>

    <!-- Estadísticas resumidas -->
    <div class="stats-grid">
      <div class="stat-card stat-total">
        <div class="stat-icon">
          <DollarSign class="w-4 h-4" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Total</p>
          <p class="stat-value">${{ statistics.total }}M</p>
        </div>
      </div>

      <div class="stat-card stat-average">
        <div class="stat-icon">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <div class="stat-content">
          <p class="stat-label">Promedio</p>
          <p class="stat-value">${{ statistics.average }}M</p>
        </div>
      </div>

      <div class="stat-card stat-max">
        <div class="stat-icon">
          <TrendingUp class="w-4 h-4" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Mayor</p>
          <p class="stat-value">${{ statistics.max }}M</p>
          <p class="stat-sublabel">{{ statistics.maxLabel }}</p>
        </div>
      </div>
    </div>

    <!-- Canvas del gráfico -->
    <div class="chart-wrapper">
      <Bar :data="chartData" :options="chartOptions" />
    </div>

    <!-- Leyenda mejorada con estadísticas -->
    <div class="chart-legend-enhanced">
      <div 
        v-for="(label, index) in labels" 
        :key="index"
        class="legend-item-enhanced"
      >
        <!-- Color y label -->
        <div class="legend-main">
          <div class="legend-color-bar" :style="{ backgroundColor: backgroundColor[index] }"></div>
          <div class="legend-info">
            <span class="legend-label">{{ label }}</span>
            <span class="legend-percentage">{{ percentages[index] }}%</span>
          </div>
        </div>
        
        <!-- Valor y cambio -->
        <div class="legend-stats">
          <span class="legend-value">${{ data[index] }}M</span>
          
          <!-- Indicador de cambio -->
          <div 
            v-if="dataChanges[index]"
            class="legend-change"
            :class="dataChanges[index].isPositive ? 'change-positive' : 'change-negative'"
          >
            <component 
              :is="dataChanges[index].isPositive ? TrendingUp : TrendingDown" 
              class="w-3 h-3" 
            />
            <span>{{ dataChanges[index].change }}%</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

