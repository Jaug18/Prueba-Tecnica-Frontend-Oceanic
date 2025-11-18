<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import type { LucideIcon } from 'lucide-vue-next'
import { TrendingUp, TrendingDown, Calendar, Activity } from 'lucide-vue-next'

interface Props {
  title: string
  todayLabel: string
  todayValue: number
  monthLabel: string
  monthValue: number
  icon?: LucideIcon
  variant?: 'default' | 'success' | 'warning' | 'info'
  trend?: number // Porcentaje de cambio
  sparklineData?: number[] // Datos para mini gráfico de tendencia
  previousPeriod?: number // Valor del período anterior para comparación
  badge?: string // Badge opcional (ej: "↑ +15% vs ayer")
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  trend: 0,
  sparklineData: () => []
})

// Valores animados
const animatedTodayValue = ref(0)
const animatedMonthValue = ref(0)

// Animar los valores al montar el componente
onMounted(() => {
  animateValue(0, props.todayValue, 1500, (val) => animatedTodayValue.value = val)
  animateValue(0, props.monthValue, 2000, (val) => animatedMonthValue.value = val)
})

// Función para animar valores
const animateValue = (start: number, end: number, duration: number, callback: (val: number) => void) => {
  const startTime = performance.now()
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Easing function (ease-out-cubic)
    const easeOut = 1 - Math.pow(1 - progress, 3)
    const current = start + (end - start) * easeOut
    
    callback(Math.floor(current))
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }
  requestAnimationFrame(animate)
}

// Formatear moneda
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

// Colores según variante
const variantColors = computed(() => {
  const colors = {
    default: {
      bg: 'bg-blue-50 dark:bg-blue-950',
      icon: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-800',
      gradient: 'from-blue-500 to-blue-600',
      lightBg: 'bg-blue-500/10',
      sparkline: '#3b82f6'
    },
    success: {
      bg: 'bg-green-50 dark:bg-green-950',
      icon: 'text-green-600 dark:text-green-400',
      border: 'border-green-200 dark:border-green-800',
      gradient: 'from-green-500 to-green-600',
      lightBg: 'bg-green-500/10',
      sparkline: '#10b981'
    },
    warning: {
      bg: 'bg-orange-50 dark:bg-orange-950',
      icon: 'text-orange-600 dark:text-orange-400',
      border: 'border-orange-200 dark:border-orange-800',
      gradient: 'from-orange-500 to-orange-600',
      lightBg: 'bg-orange-500/10',
      sparkline: '#f59e0b'
    },
    info: {
      bg: 'bg-purple-50 dark:bg-purple-950',
      icon: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800',
      gradient: 'from-purple-500 to-purple-600',
      lightBg: 'bg-purple-500/10',
      sparkline: '#a855f7'
    }
  }
  return colors[props.variant]
})

const isPositiveTrend = computed(() => props.trend >= 0)

// Generar puntos SVG para el mini gráfico de tendencia
const sparklinePath = computed(() => {
  if (!props.sparklineData || props.sparklineData.length === 0) return ''
  
  const data = props.sparklineData
  const width = 100
  const height = 32
  const padding = 2
  
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding
    const y = height - padding - ((value - min) / range) * (height - padding * 2)
    return `${x},${y}`
  })
  
  return `M ${points.join(' L ')}`
})

// Calcular cambio vs período anterior
const previousPeriodChange = computed(() => {
  if (!props.previousPeriod || props.previousPeriod === 0) return null
  
  const change = ((props.todayValue - props.previousPeriod) / props.previousPeriod) * 100
  return {
    value: Math.abs(change).toFixed(1),
    isPositive: change >= 0
  }
})

</script>

<template>
  <div 
    class="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group stats-card"
    :class="variantColors.border"
  >
    <!-- Fondo degradado sutil con animación -->
    <div 
      class="absolute top-0 right-0 w-40 h-40 opacity-5 rounded-full blur-3xl transition-all duration-500 group-hover:opacity-15 group-hover:scale-110"
      :class="`bg-gradient-to-br ${variantColors.gradient}`"
    />
    
    <!-- Decoración adicional -->
    <div 
      class="absolute bottom-0 left-0 w-24 h-24 opacity-5 rounded-full blur-2xl"
      :class="variantColors.lightBg"
    />
    
    <!-- Contenido -->
    <div class="relative z-[1]">
      <!-- Header con título, badge e icono -->
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <p class="text-sm font-medium text-muted-foreground">{{ title }}</p>
            
            <!-- Badge personalizado -->
            <span 
              v-if="badge"
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition-all"
              :class="isPositiveTrend 
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'"
            >
              <Activity class="w-2.5 h-2.5" />
              {{ badge }}
            </span>
          </div>
          
          <!-- Indicador de cambio vs período anterior -->
          <div 
            v-if="previousPeriodChange"
            class="flex items-center gap-1.5 text-[11px] font-medium mt-1"
            :class="previousPeriodChange.isPositive 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'"
          >
            <component 
              :is="previousPeriodChange.isPositive ? TrendingUp : TrendingDown" 
              class="w-3 h-3" 
            />
            <span>{{ previousPeriodChange.value }}% vs período anterior</span>
          </div>
        </div>
        
        <!-- Icono con efecto de brillo -->
        <div 
          v-if="icon"
          class="relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
          :class="variantColors.bg"
        >
          <component :is="icon" :class="['w-6 h-6 transition-transform', variantColors.icon]" />
          
          <!-- Efecto de brillo al hover -->
          <div 
            class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            :class="`bg-gradient-to-br ${variantColors.gradient}`"
            style="opacity: 0.1;"
          />
        </div>
      </div>

      <!-- Valores principales con animación -->
      <div class="space-y-4">
        <!-- Valor de hoy/total -->
        <div>
          <div class="flex items-baseline gap-2">
            <p class="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r" :class="variantColors.gradient">
              {{ formatCurrency(animatedTodayValue) }}
            </p>
            
            <!-- Indicador de tendencia inline -->
            <div 
              v-if="trend !== 0"
              class="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-xs font-semibold"
              :class="isPositiveTrend 
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'"
            >
              <component :is="isPositiveTrend ? TrendingUp : TrendingDown" class="w-3 h-3" />
              <span>{{ Math.abs(trend) }}%</span>
            </div>
          </div>
          
          <p class="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <Calendar class="w-3 h-3" />
            {{ todayLabel }}
          </p>
        </div>

        <!-- Mini gráfico de tendencia (sparkline) -->
        <div 
          v-if="sparklineData && sparklineData.length > 0"
          class="h-8 w-full rounded-lg overflow-hidden"
          :class="variantColors.lightBg"
        >
          <svg 
            viewBox="0 0 100 32" 
            class="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="sparkline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" :stop-color="variantColors.sparkline" stop-opacity="0.5"/>
                <stop offset="100%" :stop-color="variantColors.sparkline" stop-opacity="0.1"/>
              </linearGradient>
            </defs>
            
            <!-- Área bajo la curva -->
            <path
              v-if="sparklinePath"
              :d="`${sparklinePath} L 100,32 L 0,32 Z`"
              fill="url(#sparkline-gradient)"
              class="animate-fade-in"
            />
            
            <!-- Línea de tendencia -->
            <path
              v-if="sparklinePath"
              :d="sparklinePath"
              fill="none"
              :stroke="variantColors.sparkline"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="animate-draw-line"
            />
          </svg>
        </div>

        <!-- Separador decorativo -->
        <div class="relative h-px bg-border">
          <div 
            class="absolute left-0 top-0 h-full w-1/3 rounded-full transition-all duration-1000"
            :class="`bg-gradient-to-r ${variantColors.gradient}`"
          />
        </div>

        <!-- Valor del mes -->
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <p class="text-xs text-muted-foreground mb-1">{{ monthLabel }}</p>
            <p class="text-xl font-bold">
              {{ formatCurrency(animatedMonthValue) }}
            </p>
          </div>

          <!-- Porcentaje de progreso -->
          <div class="text-right">
            <p class="text-xs text-muted-foreground mb-1">Progreso</p>
            <p class="text-lg font-bold" :class="variantColors.icon">
              {{ Math.round((todayValue / monthValue) * 100) }}%
            </p>
          </div>
        </div>
      </div>

      <!-- Barra de progreso decorativa mejorada -->
      <div class="mt-4 h-2 bg-muted rounded-full overflow-hidden relative">
        <div 
          class="absolute inset-0 h-full rounded-full transition-all duration-1000 ease-out overflow-hidden"
          :style="{ width: `${Math.min((todayValue / monthValue) * 100, 100)}%` }"
        >
          <div 
            class="h-full rounded-full animate-shimmer"
            :class="`bg-gradient-to-r ${variantColors.gradient}`"
            style="background-size: 200% 100%;"
          />
        </div>
      </div>
    </div>
  </div>
</template>
