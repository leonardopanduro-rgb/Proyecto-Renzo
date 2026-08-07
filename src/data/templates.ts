import type { Template } from '../types/template';

export const templates: Template[] = [
  {
    id: '1',
    slug: 'control-gastos-personales',
    title: 'Control de Gastos Personales',
    description: 'Plantilla completa para llevar el seguimiento de tus ingresos y gastos mensuales.',
    longDescription: 'Esta plantilla de Control de Gastos Personales está diseñada para ayudarte a tomar el control de tus finanzas. Podrás registrar tus ingresos y categorizar tus gastos diarios para entender mejor a dónde va tu dinero.\n\nCuenta con gráficos automáticos y resúmenes visuales que te permitirán identificar áreas de ahorro y mantener un presupuesto balanceado sin complicaciones técnicas.',
    category: 'Finanzas',
    image: '/images/control-gastos-personales.png',
    file: '/templates/control-gastos-personales.xlsx',
    downloads: 2847,
    featured: true,
    features: [
      'Registro diario de gastos e ingresos',
      'Categorización personalizable',
      'Gráficos interactivos de distribución',
      'Resumen mensual automático',
      'Comparativa mes a mes'
    ]
  },
  {
    id: '2',
    slug: 'presupuesto-mensual',
    title: 'Presupuesto Mensual',
    description: 'Organiza tus finanzas planificando tus ingresos y gastos mes a mes.',
    longDescription: 'La herramienta definitiva para la planificación financiera. Con esta plantilla podrás establecer límites de gasto por categoría y comparar tu presupuesto planeado contra tus gastos reales.\n\nIdeal para familias y personas que buscan mantener una disciplina financiera y alcanzar sus metas de ahorro a corto y largo plazo.',
    category: 'Finanzas',
    image: '/images/presupuesto-mensual.png',
    file: '/templates/presupuesto-mensual.xlsx',
    downloads: 3521,
    featured: true,
    features: [
      'Planificación de presupuesto por categorías',
      'Seguimiento de gasto real vs presupuestado',
      'Alertas de sobregiro visuales',
      'Metas de ahorro integradas',
      'Dashboard resumen anual'
    ]
  },
  {
    id: '3',
    slug: 'control-inventario',
    title: 'Control de Inventario',
    description: 'Gestiona el stock de tu negocio de manera eficiente y automatizada.',
    longDescription: 'Mantén un registro exacto de las entradas y salidas de mercancía en tu negocio. Esta plantilla calcula automáticamente el valor de tu inventario y te avisa cuando los niveles están por debajo del mínimo establecido.\n\nDiseñada específicamente para pequeños y medianos comercios que necesitan una solución robusta sin incurrir en software costoso.',
    category: 'Negocios',
    image: '/images/control-inventario.png',
    file: '/templates/control-inventario.xlsx',
    downloads: 1893,
    featured: true,
    features: [
      'Registro de entradas y salidas',
      'Cálculo de stock actual',
      'Alertas de stock mínimo (Reorden)',
      'Valorización de inventario',
      'Búsqueda rápida por código o producto'
    ]
  },
  {
    id: '4',
    slug: 'flujo-de-caja',
    title: 'Flujo de Caja',
    description: 'Proyecta y analiza la liquidez de tu empresa en tiempo real.',
    longDescription: 'Conoce con exactitud de cuánto efectivo dispones y cuánto necesitarás en el futuro. Esta plantilla de flujo de caja (cash flow) te permite registrar movimientos diarios y proyectar saldos a fin de mes.\n\nEs fundamental para tomar decisiones de inversión, solicitar financiamiento o prever posibles déficits de efectivo antes de que ocurran.',
    category: 'Finanzas',
    image: '/images/flujo-de-caja.png',
    file: '/templates/flujo-de-caja.xlsx',
    downloads: 1245,
    featured: false,
    features: [
      'Proyección de ingresos y egresos',
      'Cálculo automático de saldo inicial y final',
      'Análisis de liquidez',
      'Gráficos de tendencia de caja',
      'Configuración multimoneda simple'
    ]
  },
  {
    id: '5',
    slug: 'registro-ventas',
    title: 'Registro de Ventas',
    description: 'Controla las ventas de tu negocio y analiza tus productos estrella.',
    longDescription: 'Lleva un historial detallado de todas tus transacciones comerciales. Podrás registrar qué vendiste, a quién, cuándo y por qué medio de pago.\n\nEl dashboard integrado te mostrará métricas clave como el ticket promedio, los productos más vendidos y el rendimiento por vendedor o sucursal.',
    category: 'Negocios',
    image: '/images/registro-ventas.png',
    file: '/templates/registro-ventas.xlsx',
    downloads: 2156,
    featured: true,
    features: [
      'Base de datos de clientes integrada',
      'Registro detallado por ítem vendido',
      'Análisis de productos más rentables',
      'Cálculo de comisiones por vendedor',
      'Reportes de ventas por mes y año'
    ]
  },
  {
    id: '6',
    slug: 'planificador-universitario',
    title: 'Planificador Universitario',
    description: 'Organiza tus materias, horarios, tareas y exámenes en un solo lugar.',
    longDescription: 'Diseñado para estudiantes que buscan maximizar su rendimiento académico. Registra tus horarios de clases, fechas de entrega de trabajos y exámenes parciales o finales.\n\nIncluye también una calculadora de promedio ponderado (GPA) para que sepas exactamente qué nota necesitas para alcanzar tus objetivos semestrales.',
    category: 'Estudios',
    image: '/images/planificador-universitario.png',
    file: '/templates/planificador-universitario.xlsx',
    downloads: 987,
    featured: false,
    features: [
      'Horario de clases visual',
      'Rastreador de tareas y entregas',
      'Calculadora de promedio (notas)',
      'Directorio de profesores y contactos',
      'Calendario de exámenes'
    ]
  },
  {
    id: '7',
    slug: 'gestion-proyectos',
    title: 'Gestión de Proyectos',
    description: 'Planifica y monitorea el avance de tus proyectos con diagrama de Gantt.',
    longDescription: 'Una herramienta esencial para líderes de equipo y freelancers. Permite desglosar proyectos en tareas, asignar responsables, definir fechas de inicio y fin, y calcular el porcentaje de avance.\n\nVisualiza fácilmente la línea de tiempo de tu proyecto mediante un diagrama de Gantt automático y asegúrate de cumplir con los plazos de entrega establecidos.',
    category: 'Productividad',
    image: '/images/gestion-proyectos.png',
    file: '/templates/gestion-proyectos.xlsx',
    downloads: 1678,
    featured: true,
    features: [
      'Diagrama de Gantt automático',
      'Asignación de tareas y responsables',
      'Cálculo de progreso en porcentaje (%)',
      'Indicadores de estado (A tiempo, Retrasado)',
      'Gestión de dependencias de tareas'
    ]
  },
  {
    id: '8',
    slug: 'control-proveedores',
    title: 'Control de Proveedores',
    description: 'Administra tus cuentas por pagar y mantén una buena relación con proveedores.',
    longDescription: 'Evita recargos por pagos atrasados y ten claridad sobre tus obligaciones financieras. Esta plantilla te ayuda a registrar facturas de proveedores, fechas de vencimiento y pagos realizados.\n\nIncluye alertas por colores que te indicarán qué facturas están próximas a vencer y cuáles ya se encuentran en mora.',
    category: 'Negocios',
    image: '/images/control-proveedores.png',
    file: '/templates/control-proveedores.xlsx',
    downloads: 834,
    featured: false,
    features: [
      'Directorio de proveedores',
      'Seguimiento de facturas y fechas de vencimiento',
      'Control de pagos y saldos pendientes',
      'Alertas de pagos próximos',
      'Historial de compras por proveedor'
    ]
  },
  {
    id: '9',
    slug: 'dashboard-financiero',
    title: 'Dashboard Financiero',
    description: 'Visualiza los KPIs más importantes de tu negocio en una sola pantalla.',
    longDescription: 'Transforma tus datos crudos en información visual fácil de interpretar. Este dashboard recopila datos de ingresos, gastos y rentabilidad para presentarlos en gráficos profesionales.\n\nPerfecto para reuniones de directorio o para que el dueño de la empresa pueda conocer la salud financiera del negocio con un solo vistazo rápido.',
    category: 'Finanzas',
    image: '/images/dashboard-financiero.png',
    file: '/templates/dashboard-financiero.xlsx',
    downloads: 1432,
    featured: false,
    features: [
      'Paneles de control (KPIs) visuales',
      'Gráficos de barras, líneas y circulares',
      'Métricas de rentabilidad y margen',
      'Comparativa de presupuesto vs real',
      'Diseño profesional y limpio'
    ]
  }
];
