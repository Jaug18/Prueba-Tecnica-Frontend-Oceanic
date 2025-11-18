<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import ChartSkeleton from './ChartSkeleton.vue'
import { PieChart, TrendingUp, TrendingDown, Target, AlertCircle, DollarSign } from 'lucide-vue-next'

// Registrar componentes
ChartJS.register(Title, Tooltip, Legend, ArcElement, ChartDataLabels)

// Props
interface Props {
  title?: string
  labels: string[]
  data: number[]
  backgroundColor?: string[]
  previousData?: number[] // Datos del período anterior para comparación
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Balance',
  backgroundColor: () => ['#3b82f6', '#f59e0b', '#10b981'],
  previousData: () => []
})

// Estado de carga
const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => isLoading.value = false, 800)
})

// Total
const total = computed(() => props.data.reduce((sum, value) => sum + value, 0))

// Calcular el valor dominante
const dominantValue = computed(() => {
  const maxValue = Math.max(...props.data)
  const maxIndex = props.data.indexOf(maxValue)
  return {
    label: props.labels[maxIndex],
    value: maxValue,
    color: props.backgroundColor[maxIndex]
  }
})

// Calcular monto total en millones
const totalAmount = computed(() => {
  return props.data.reduce((sum, value) => sum + ((value / 100) * 10000), 0)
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

// Calcular estadísticas
const statistics = computed(() => {
  const max = Math.max(...props.data)
  const maxIndex = props.data.indexOf(max)
  const min = Math.min(...props.data)
  const minIndex = props.data.indexOf(min)
  const average = props.data.reduce((a, b) => a + b, 0) / props.data.length
  
  return {
    max: {
      value: max.toFixed(1),
      label: props.labels[maxIndex],
      color: props.backgroundColor[maxIndex]
    },
    min: {
      value: min.toFixed(1),
      label: props.labels[minIndex]
    },
    average: average.toFixed(1),
    total: props.data.reduce((a, b) => a + b, 0)
  }
})

// Insight automático
const insight = computed(() => {
  const dominant = statistics.value.max
  return {
    message: `${dominant.label} es el componente más grande con ${dominant.value}%`,
    type: 'info'
  }
})

// Calcular valor en dólares de cada segmento
const dollarValues = computed(() => {
  return props.data.map(value => ((value / 100) * 10000).toFixed(0))
})

// Datos del gráfico
const chartData = computed(() => ({
  labels: props.labels,
  datasets: [{
    data: props.data,
    backgroundColor: props.backgroundColor,
    borderColor: '#ffffff',
    borderWidth: 4,
    hoverOffset: 25,
    hoverBorderWidth: 6
  }]
}))

// Opciones del gráfico
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '60%', // Reducido de 70% a 60% para hacer las barras más gruesas
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.96)',
      padding: 14,
      titleFont: { size: 14, weight: '600', family: "'Inter', sans-serif" },
      bodyFont: { size: 13, family: "'Inter', sans-serif" },
      borderColor: 'rgba(59, 130, 246, 0.6)',
      borderWidth: 1,
      cornerRadius: 10,
      yAlign: 'bottom', // Posicionar el tooltip abajo
      xAlign: 'center', // Centrar horizontalmente
      caretSize: 8, // Tamaño de la flecha
      caretPadding: 15, // Separación entre el tooltip y el gráfico
      displayColors: true,
      callbacks: {
        label: (context: any) => {
          const value = context.parsed || 0
          const percentage = ((value / total.value) * 100).toFixed(1)
          return `  ${context.label}: ${value}% (${percentage}% del balance)`
        }
      }
    },
    datalabels: {
      color: '#ffffff',
      font: { weight: 'bold', size: 15, family: "'Inter', sans-serif" }, // Aumentado de 14 a 15
      formatter: (value: number) => {
        const percentage = ((value / total.value) * 100).toFixed(1)
        return `${percentage}%`
      },
      textShadowColor: 'rgba(0, 0, 0, 0.5)',
      textShadowBlur: 4
    }
  },
  animation: {
    animateRotate: true,
    animateScale: true,
    duration: 1500,
    easing: 'easeInOutQuart',
    delay: (context: any) => context.type === 'data' ? context.dataIndex * 200 : 0
  },
  interaction: {
    intersect: true,
    mode: 'point'
  }
}))
</script>

<template>
  <!-- Loader -->
  <ChartSkeleton v-if="isLoading" type="pie" />

  <!-- Gráfico -->
  <div v-else class="chart-container">
    
    <!-- Header con insight -->
    <div class="chart-header">
      <div class="flex-1">
        <h3 class="chart-title">
          <span class="title-indicator" style="background: linear-gradient(to bottom, #3b82f6, #9333ea);"></span>
          {{ title }}
        </h3>
        <p class="chart-subtitle">Distribución porcentual</p>
        
        <!-- Insight automático -->
        <div class="insight-badge insight-info">
          <AlertCircle class="w-3.5 h-3.5" />
          <span>{{ insight.message }}</span>
        </div>
      </div>
      <div class="chart-icon" style="background: linear-gradient(to bottom right, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));">
        <PieChart class="w-5 h-5 text-blue-500" />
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
          <p class="stat-value">${{ totalAmount.toFixed(0) }}M</p>
        </div>
      </div>

      <div class="stat-card stat-average">
        <div class="stat-icon">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div class="stat-content">
          <p class="stat-label">Promedio</p>
          <p class="stat-value">{{ statistics.average }}%</p>
        </div>
      </div>

      <div class="stat-card stat-max">
        <div class="stat-icon">
          <Target class="w-4 h-4" />
        </div>
        <div class="stat-content">
          <p class="stat-label">Mayor</p>
          <p class="stat-value">{{ statistics.max.value }}%</p>
          <p class="stat-sublabel">{{ statistics.max.label }}</p>
        </div>
      </div>
    </div>

    <!-- Canvas del gráfico con fondo decorativo -->
    <div class="pie-chart-wrapper" style="position: relative;">
      <!-- Fondo decorativo sutil -->
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none;">
        <div style="width: 85%; height: 85%; border-radius: 50%; background: radial-gradient(circle, rgba(59, 130, 246, 0.03) 0%, rgba(147, 51, 234, 0.02) 50%, transparent 100%);"></div>
      </div>
      
      <div class="w-full h-full" style="position: relative; z-index: 1;">
        <Doughnut :data="chartData" :options="chartOptions" />
      </div>

      <!-- Label central con estadística principal -->
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 5;">
        <div style="text-align: center; padding: 1.5rem;">
          <p style="font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, #3b82f6, #9333ea); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; line-height: 1;">
            {{ total }}%
          </p>
          <p style="font-size: 0.875rem; color: hsl(var(--muted-foreground)); margin-top: 0.5rem; font-weight: 600;">
            Total Balance
          </p>
          <p style="font-size: 0.75rem; color: hsl(var(--muted-foreground)); margin-top: 0.25rem; font-weight: 500;">
            ${{ totalAmount.toFixed(0) }}M
          </p>
        </div>
      </div>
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
            <span class="legend-percentage">{{ ((data[index] / statistics.total) * 100).toFixed(1) }}% del total</span>
          </div>
        </div>
        
        <!-- Valor y cambio -->
        <div class="legend-stats">
          <span class="legend-value">{{ data[index] }}%</span>
          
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

