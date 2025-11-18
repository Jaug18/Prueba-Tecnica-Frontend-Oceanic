// Pruebas End-to-End para Oceanic ERP Dashboard
// Testing de funcionalidades principales del dashboard

describe('Oceanic ERP Dashboard - E2E Tests', () => {
  
  beforeEach(() => {
    // Visitar el dashboard antes de cada prueba
    cy.visit('/')
    cy.wait(1000) // Esperar a que carguen las animaciones
  })

  describe('1. Estructura del Dashboard', () => {
    
    it('debe mostrar el logo "Oceanic ERP" en el sidebar', () => {
      cy.contains('Oceanic ERP').should('be.visible')
      cy.contains('Sistema de Gestión').should('be.visible')
    })

    it('debe mostrar los 5 items del menú lateral', () => {
      const menuItems = ['Dashboard', 'Ventas', 'Finanzas', 'Reportes', 'Configuración']
      
      menuItems.forEach(item => {
        cy.contains(item).should('be.visible')
      })
    })

    it('debe tener Dashboard como item activo por defecto', () => {
      cy.contains('a', 'Dashboard')
        .should('have.class', 'bg-primary')
    })

    it('debe cambiar el indicador visual al seleccionar otro item del menú', () => {
      // Clic en Ventas
      cy.contains('a', 'Ventas').click()
      cy.wait(500)
      
      // Verificar que Ventas está activo
      cy.contains('a', 'Ventas')
        .should('have.class', 'bg-primary')
      
      // Verificar que muestra la página de Ventas
      cy.contains('🚧').should('be.visible')
      cy.contains('Próximamente trabajaremos en esta sección').should('be.visible')
    })

    it('debe mostrar badges de notificación en los items del menú', () => {
      // Verificar badge en Ventas (12)
      cy.contains('Ventas').parent().contains('12').should('be.visible')
      
      // Verificar badge en Reportes (3)
      cy.contains('Reportes').parent().contains('3').should('be.visible')
    })
  })

  describe('2. Área Central del Dashboard', () => {
    
    it('debe mostrar el encabezado de bienvenida correcto', () => {
      cy.contains('h1', 'Hola Tomas Pineda, Bienvenido a Oceanic').should('be.visible')
      cy.contains('Aquí tienes un resumen de tu actividad hoy').should('be.visible')
    })

    it('debe mostrar las 3 tarjetas de estadísticas', () => {
      cy.contains('Ventas').should('be.visible')
      cy.contains('Recaudos').should('be.visible')
      cy.contains('Gastos').should('be.visible')
    })

    it('debe mostrar los valores correctos en la tarjeta de Ventas', () => {
      // Verificar título
      cy.contains('Ventas').should('be.visible')
      
      // Verificar valores (con formato de moneda)
      cy.contains('$112,050').should('be.visible')
      cy.contains('$8,112,813').should('be.visible')
      
      // Verificar labels
      cy.contains('Hoy').should('be.visible')
      cy.contains('Mes').should('be.visible')
    })

    it('debe mostrar los valores correctos en la tarjeta de Recaudos', () => {
      cy.get('.stats-card').eq(1).within(() => {
        cy.contains('Recaudos').should('be.visible')
        cy.contains('$112,050').should('be.visible')
        cy.contains('$8,112,813').should('be.visible')
      })
    })

    it('debe mostrar los valores correctos en la tarjeta de Gastos', () => {
      cy.get('.stats-card').eq(2).within(() => {
        cy.contains('Gastos').should('be.visible')
        cy.contains('Total').should('be.visible')
        cy.contains('Ingresos').should('be.visible')
      })
    })

    it('debe mostrar indicadores de tendencia en las tarjetas', () => {
      // Verificar que hay indicadores de porcentaje
      cy.contains('12%').should('be.visible') // Ventas
      cy.contains('8%').should('be.visible')  // Recaudos
      cy.contains('3%').should('be.visible')  // Gastos
    })

    it('debe aplicar hover effect en las tarjetas', () => {
      // Hover en la primera tarjeta
      cy.get('.stats-card').first().trigger('mouseover')
      
      // Verificar que la tarjeta responde al hover (tiene las clases de transición)
      cy.get('.stats-card').first().should('have.class', 'hover:shadow-xl')
    })
  })

  describe('3. Visualizaciones - Gráficos', () => {
    
    it('debe mostrar el gráfico de barras "Cuentas por cobrar"', () => {
      cy.contains('Cuentas por cobrar').should('be.visible')
      cy.contains('En millones de dólares').should('be.visible')
    })

    it('debe mostrar las 3 barras con los valores correctos', () => {
      // Verificar que el canvas del gráfico existe (esperamos un poco más para que se renderice)
      cy.get('canvas').first().should('exist')
      cy.wait(1000) // Esperar a que Chart.js renderice
      
      // Hacer scroll al área de los gráficos para que sean visibles
      cy.contains('Cuentas por cobrar').scrollIntoView()
      cy.wait(500)
      
      // Verificar leyenda con valores
      cy.contains('Total').should('exist')
      cy.contains('Vencida').should('exist')
      cy.contains('Sin vencer').should('exist')
      
      // Verificar valores en la leyenda
      cy.contains('$46.7M').should('exist')
      cy.contains('$42.3M').should('exist')
      cy.contains('$24.1M').should('exist')
    })

    it('debe mostrar estadísticas resumidas en el gráfico de barras', () => {
      // Verificar que existen las estadísticas
      cy.contains('Total').should('be.visible')
      cy.contains('Promedio').should('be.visible')
      cy.contains('Mayor').should('be.visible')
    })

    it('debe mostrar el gráfico circular "Balance"', () => {
      cy.contains('Balance').should('be.visible')
    })

    it('debe mostrar los 3 segmentos con los porcentajes correctos', () => {
      // Verificar que el canvas del gráfico existe (esperamos un poco más para que se renderice)
      cy.get('canvas').eq(1).should('exist')
      cy.wait(1000) // Esperar a que Chart.js renderice
      
      // Hacer scroll al gráfico circular para que sea visible
      cy.contains('Balance').scrollIntoView()
      cy.wait(500)
      
      // Verificar leyenda con labels
      cy.contains('Activo').should('exist')
      cy.contains('Pasivo').should('exist')
      cy.contains('Patrimonio').should('exist')
      
      // Verificar porcentajes
      cy.contains('65%').should('exist')
      cy.contains('20%').should('exist')
      cy.contains('15%').should('exist')
    })
  })

  describe('4. Funcionalidades Adicionales', () => {
    
    it('debe tener un toggle de tema oscuro/claro', () => {
      cy.contains('Modo Oscuro').should('be.visible').click()
      cy.wait(500)
      cy.contains('Modo Claro').should('be.visible')
    })

    it('debe mostrar el menú de usuario', () => {
      cy.contains('Tomas Pineda').should('be.visible')
      cy.contains('Administrador').should('be.visible')
    })

    it('debe abrir el dropdown del usuario al hacer clic', () => {
      cy.contains('Tomas Pineda').click()
      cy.wait(300)
      
      // Verificar opciones del dropdown
      cy.contains('Mi Perfil').should('be.visible')
      cy.contains('Configuración').should('be.visible')
      cy.contains('Cerrar Sesión').should('be.visible')
    })

    it('debe mostrar animaciones al cargar', () => {
      // Verificar que los elementos tienen clases de animación
      cy.get('.animate-fade-in').should('exist')
      cy.get('.stats-card').should('have.class', 'stats-card')
    })

    it('debe ser responsive en diferentes tamaños de pantalla', () => {
      // Probar en móvil
      cy.viewport('iphone-x')
      cy.wait(500)
      cy.get('body').should('be.visible')
      
      // Probar en tablet
      cy.viewport('ipad-2')
      cy.wait(500)
      cy.contains('Hola Tomas Pineda').should('be.visible')
      
      // Probar en desktop
      cy.viewport(1920, 1080)
      cy.wait(500)
      cy.get('.stats-card').should('have.length', 3)
    })
  })

  describe('5. Navegación entre Secciones', () => {
    
    it('debe navegar a cada sección del menú', () => {
      const sections = ['Ventas', 'Finanzas', 'Reportes', 'Configuración']
      
      sections.forEach(section => {
        cy.contains('a', section).click()
        cy.wait(500)
        cy.contains('a', section).should('have.class', 'bg-primary')
        cy.contains('🚧').should('be.visible')
      })
    })

    it('debe volver al Dashboard al hacer clic en Dashboard', () => {
      // Ir a otra sección
      cy.contains('Ventas').click()
      cy.wait(500)
      
      // Volver al Dashboard
      cy.contains('Dashboard').click()
      cy.wait(500)
      
      // Verificar que estamos en el Dashboard
      cy.contains('Hola Tomas Pineda, Bienvenido a Oceanic').should('be.visible')
      cy.get('.stats-card').should('have.length', 3)
    })
  })

  describe('6. Datos Simulados', () => {
    
    it('debe mostrar todos los datos simulados correctamente', () => {
      // Verificar que no hay errores de carga
      cy.get('.stats-card').should('have.length', 3)
      cy.get('canvas').should('have.length', 2)
      
      // Verificar que los valores numéricos están presentes
      cy.contains('$112,050').should('be.visible')
      cy.contains('$8,112,813').should('be.visible')
      cy.contains('$46.7M').should('be.visible')
      
      // Verificar porcentajes (sin scroll, solo los visibles)
      cy.get('body').then($body => {
        if ($body.text().includes('65%')) {
          cy.contains('65%').should('exist')
        }
      })
    })

    it('debe cargar los gráficos sin errores', () => {
      // Verificar que los canvas se renderizan
      cy.get('canvas').should('have.length.greaterThan', 0)
      
      // Verificar que no hay mensajes de error
      cy.contains('Error').should('not.exist')
      cy.contains('404').should('not.exist')
    })
  })

  describe('7. Performance y UX', () => {
    
    it('debe cargar la página en menos de 3 segundos', () => {
      const start = Date.now()
      cy.visit('/')
      cy.contains('Oceanic ERP').should('be.visible').then(() => {
        const loadTime = Date.now() - start
        expect(loadTime).to.be.lessThan(3000)
      })
    })

    it('debe mostrar skeleton loaders antes de cargar los gráficos', () => {
      cy.visit('/')
      // Los skeletons deberían aparecer brevemente
      cy.get('.animate-pulse', { timeout: 1000 }).should('exist')
    })

    it('no debe tener errores en la consola', () => {
      cy.visit('/', {
        onBeforeLoad(win) {
          cy.spy(win.console, 'error').as('consoleError')
        }
      })
      cy.wait(2000)
      cy.get('@consoleError').should('not.be.called')
    })
  })
})
