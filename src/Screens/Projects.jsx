import React, { useState, useEffect } from 'react'
import {
  FaGithub,
  FaPhp,
  FaNodeJs,
  FaReact,
  FaVuejs,
  FaDocker,
  FaPython,
  FaLinux,
  FaGitAlt,
  FaJava,
  FaProjectDiagram,
  FaTimes,
  FaCheckCircle,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa6";
import { TbBrandLaravel } from "react-icons/tb";
import { PiFileSqlFill } from "react-icons/pi";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiTypescript,
  SiExpress,
  SiJest,
  SiDjango,
  SiFastify,
  SiPrisma,
  SiSpringboot,
  SiRedis,
} from "react-icons/si";
import '../styles/movements.css'

const PROJECTS_LIST = [
  {
    id: 'proveko',
    title: 'Proveko',
    subtitle: 'Plataforma SaaS Empresarial Multi-Tenant en TypeScript',
    role: 'SaaS / Hexagonal',
    architectureTag: 'Arquitectura Hexagonal + N Microservicios + M Módulos + PgBouncer',
    repo: 'https://github.com/alexmargomez/Proveko',
    description:
      'Plataforma SaaS empresarial Multi-Tenant en TypeScript (Arquitectura Hexagonal): API Gateway, N microservicios y M módulos activables por cliente.',
    schemaSteps: [
      {
        layer: '1. Entrada & Edge',
        title: 'Web-App & API Gateway',
        detail: 'Enrutamiento /api/v1/ms:<dominio>/mod:<modulo>/* + Rate Limit',
        items: ['Workstation SPA', 'API Gateway TS', 'Validador Ed25519'],
      },
      {
        layer: '2. Plano de Control',
        title: 'Core & Billing Services',
        detail: 'Auth Ed25519, Grafo de Módulos, Cotizador y Warm Sandbox (<30ms)',
        items: ['core-service', 'billing-service', 'Warm Sandbox Pool'],
      },
      {
        layer: '3. Plano de Datos (N → M)',
        title: 'N Microservicios & M Módulos',
        detail: 'Compuerta Gatekeeper + Feature Toggles (on/off por suscripción)',
        items: ['ms:crm / inventory', 'ms:invoicing / gastro', 'ms:hotel / finance'],
      },
      {
        layer: '4. Persistencia Aislada',
        title: 'Celdas PostgreSQL + PgBouncer',
        detail: 'Transaction Pooling y aislamiento de esquemas srv_<dominio> por tenant',
        items: ['db_tenant_<id>', 'PgBouncer Pooling', 'READONLY_ARCHIVE'],
      },
    ],
    deepDive: [
      {
        title: 'Jerarquía Abierta de 3 Niveles (Principio Open/Closed - SOLID)',
        text: 'Separa estrictamente la Plataforma (Nivel 1), los N Microservicios independientes de red y despliegue como ms:crm, ms:inventory o ms:invoicing (Nivel 2), y los M Módulos internos mod:<dominio>-<modulo> (Nivel 3) que se prenden o apagan en caliente según la suscripción de cada cliente.',
      },
      {
        title: 'Regla Gatekeeper & Grafo de Capacidades Dinámicas',
        text: 'Cada módulo interno se estructura bajo Arquitectura Hexagonal (domain.ts, application.ts, infrastructure.ts) y declara reglas declarativas requires, mutex_group y transición automática a modo histórico READONLY_ARCHIVE mediante supersedes sin pérdida de datos.',
      },
      {
        title: 'Aislamiento Multi-Tenant en Celdas Físicas & Warm Sandbox Pool',
        text: 'Utiliza celdas PostgreSQL con PgBouncer en modo Transaction Pooling (esquemas srv_<dominio> por inquilino) e incorpora un pool precalentado de bases de datos (db_sandbox_001..050) para asignar entornos de prueba en menos de 30 ms.',
      },
    ],
    techs: [
      { icon: SiTypescript, name: 'TypeScript' },
      { icon: FaNodeJs, name: 'Node.js' },
      { icon: FaReact, name: 'React / Web-App' },
      { icon: PiFileSqlFill, name: 'PostgreSQL / PgBouncer' },
      { icon: FaDocker, name: 'Docker Compose' },
      { icon: FaLinux, name: 'Linux' },
      { icon: FaGitAlt, name: 'Git' },
    ],
  },
  {
    id: 'alpanel',
    title: 'ALpanel',
    subtitle: 'Orquestador VPS y PaaS Multicontenedor en Arquitectura Hexagonal',
    role: 'PaaS / Hexagonal',
    architectureTag: 'Arquitectura Hexagonal + Token Bucket (<1ms RAM) + Ring Buffer',
    repo: 'https://github.com/alexmargomez/ALpanel',
    description:
      'Orquestador VPS y PaaS en Arquitectura Hexagonal (Fastify, Vue 3, TS, Dockerode): despliegues Git, SSL Caddy, backups SQL, RBAC y telemetría viva.',
    schemaSteps: [
      {
        layer: '1. Escudo Perimetral',
        title: 'Caddy SSL & DDoS Shield',
        detail: 'Rate-Limiter Token Bucket O(1) en RAM (<1ms) adaptativo por CPU',
        items: ['Caddy Reverse Proxy', 'Token Bucket <0.02ms', 'Auto-Escala CPU >70%'],
      },
      {
        layer: '2. Núcleo Hexagonal',
        title: 'Fastify API & WebSockets',
        detail: 'Casos de uso desacoplados, RBAC, telemetría en vivo y terminal SSH',
        items: ['Fastify + TS 5.5', 'Realtime WebSockets', '36 Tests Jest'],
      },
      {
        layer: '3. Ingesta & Backpressure',
        title: 'Ring Buffer en Memoria',
        detail: 'Cola circular de 25,000 eventos con volcado por lotes cada 500 logs o 2s',
        items: ['Ring Buffer RAM', '-99% IOPS SQL', 'Backpressure HTTP 429'],
      },
      {
        layer: '4. Adaptadores de Infra',
        title: 'Dockerode, Git & SQL Backup',
        detail: 'Despliegue en 4 niveles seguros e inspector/volcado en caliente',
        items: ['Docker Compose v2', 'Git Rollback Auto', 'mysqldump / pg_dump'],
      },
    ],
    deepDive: [
      {
        title: 'Escudo DDoS & Rate-Limiting Dinámico por CPU (< 1ms en RAM)',
        text: 'Middleware nativo en memoria volátil (~0.02 ms por decisión, 0 I/O de disco) basado en Token Bucket. Monitorea la CPU real del VPS: si supera el 70% reduce el tráfico global al 60%, y si supera el 80% activa el Escudo Crítico al 25% bloqueando IPs atacantes.',
      },
      {
        title: 'Motor de Ingesta con Ring Buffer & Contrapresión (Backpressure)',
        text: 'Evita colapsar el disco duro ante ráfagas masivas acumulando hasta 25,000 eventos de auditoría en un Ring Buffer en RAM y persistiendo en lotes con createMany cada 500 registros o 2 segundos, ahorrando más del 99% de operaciones IOPS en MariaDB.',
      },
      {
        title: 'Ciclo de Despliegue Seguro en 4 Niveles Desacoplados',
        text: 'Separa Git Pull (con rollback automático git reset --hard ante conflictos), Restart Docker, Rebuild (preservando volúmenes de base de datos) y Rebuild Destroy protegido por confirmación, además de backups .sql en 1 clic.',
      },
    ],
    techs: [
      { icon: SiTypescript, name: 'TypeScript' },
      { icon: SiFastify, name: 'Fastify' },
      { icon: FaVuejs, name: 'Vue 3' },
      { icon: FaNodeJs, name: 'Node.js 20' },
      { icon: FaDocker, name: 'Dockerode' },
      { icon: PiFileSqlFill, name: 'MariaDB / SQL' },
      { icon: SiPrisma, name: 'Prisma' },
      { icon: SiJest, name: 'Jest' },
      { icon: FaLinux, name: 'Linux VPS' },
    ],
  },
  {
    id: 'zapatoqueando',
    title: 'Servidor_Zapatoqueando',
    subtitle: 'Plataforma Geoespacial y Turística con Enrutamiento Vial Dijkstra',
    role: 'GeoSpatial / Hexagonal',
    architectureTag: 'Arquitectura Hexagonal (Vertical Slicing) + Grafo Vial Dijkstra OSM',
    repo: 'https://github.com/alexmargomez/Servidor_Zapatoqueando',
    description:
      'Plataforma geoespacial y turística en Arquitectura Hexagonal (Vue 3, TS, Prisma): enrutamiento vial Dijkstra OSM, rutas GeoJSON y caché de tiles.',
    schemaSteps: [
      {
        layer: '1. Cliente Cartográfico',
        title: 'Vue 3 SPA & Leaflet',
        detail: 'Mapa interactivo multicategoría, buscador en vivo y Backoffice JWT',
        items: ['Vue 3 + Tailwind', 'Leaflet Map Engine', 'Backoffice /admin'],
      },
      {
        layer: '2. Caché Geoespacial',
        title: 'Tile Proxy & Overpass OSM',
        detail: 'Almacenamiento local de teselas y extracción de red vial GeoJSON',
        items: ['Caché Local Tiles', 'Overpass API Seed', 'osmtogeojson'],
      },
      {
        layer: '3. Dominio & Algoritmia',
        title: 'Vertical Slicing + Dijkstra',
        detail: 'Cálculo de rutas óptimas punto a punto y Value Objects inmutables',
        items: ['Algoritmo Dijkstra', 'CoordinatesVO', 'RouteColorVO'],
      },
      {
        layer: '4. Infraestructura & Datos',
        title: 'Prisma ORM & PostgreSQL',
        detail: 'Persistencia relacional y geometrías LineString con 41 tests Jest',
        items: ['PostgreSQL 15', 'Prisma 5.22', '41 Unit Tests Jest'],
      },
    ],
    deepDive: [
      {
        title: 'Arquitectura Hexagonal por Módulos (Vertical Slicing)',
        text: 'Código organizado en src/modules/ (users, places, posters, routes, streets, uploads), aislando estrictamente domain/ (Entidades, Value Objects CoordinatesVO, RouteColorVO), application/ (Casos de Uso y Puertos) e infrastructure/ (Express, Prisma).',
      },
      {
        title: 'Enrutamiento Vial con Algoritmo de Dijkstra & GeoJSON',
        text: 'Construye el grafo vial del municipio a partir de vectores de OpenStreetMap (Overpass API) y ejecuta el algoritmo de caminos mínimos de Dijkstra para trazar rutas punto a punto con geometrías LineString, distancia y duración.',
      },
      {
        title: 'Proxy con Caché Local de Teselas (Tiles OpenStreetMap)',
        text: 'Implementa una capa de caché en disco (public/map-cache/) para servir los bloques del mapa a máxima velocidad, reduciendo el consumo de ancho de banda externo y permitiendo replicar la plataforma en cualquier municipio.',
      },
    ],
    techs: [
      { icon: FaVuejs, name: 'Vue 3' },
      { icon: SiTypescript, name: 'TypeScript' },
      { icon: FaNodeJs, name: 'Node.js' },
      { icon: SiExpress, name: 'Express.js' },
      { icon: SiPrisma, name: 'Prisma ORM' },
      { icon: PiFileSqlFill, name: 'PostgreSQL' },
      { icon: RiTailwindCssFill, name: 'Tailwind CSS' },
      { icon: SiJest, name: 'Jest' },
      { icon: FaDocker, name: 'Docker' },
    ],
  },
  {
    id: 'fixmotor',
    title: 'FixMotor',
    subtitle: 'Sistema ERP/POS Automotriz, Kardex Valorizado y Taller Kanban',
    role: 'ERP & POS / FullStack',
    architectureTag: 'Monorepo Multicontenedor + Domain Services ACID + React 19',
    repo: 'https://github.com/alexmargomez/FixMotor',
    description:
      'Sistema ERP/POS automotriz (Laravel 11, React 19, MariaDB): facturación PDF/WhatsApp, inventario valorizado, taller Kanban, cartera y comisiones.',
    schemaSteps: [
      {
        layer: '1. Estación Operativa',
        title: 'React 19 SPA & Escáner SKU',
        detail: 'POS híbrido, tablero Kanban de 5 etapas y alertas SOAT/Aceite',
        items: ['React 19 + Vite 6', 'Kanban en Vivo', 'Lector Código Barras'],
      },
      {
        layer: '2. Contratos & Seguridad',
        title: 'Sanctum & 14 FormRequests',
        detail: 'Autenticación Bearer stateless, validación estricta y 9 JsonResources',
        items: ['Laravel Sanctum', '14 FormRequests', '9 JsonResources'],
      },
      {
        layer: '3. Capa de Dominio',
        title: '7 Servicios de Dominio ACID',
        detail: 'Facturación mixta, cotizaciones sin descuento de stock y comisiones',
        items: ['app/Services/*', 'DB::transaction', 'Snappy PDF / wa.me'],
      },
      {
        layer: '4. Persistencia & QA',
        title: 'MariaDB 11.4 & PHPUnit 11',
        detail: 'Kardex valorizado (Costo vs Venta), cartera y 14 suites de pruebas',
        items: ['MariaDB 11.4 LTS', '14 Suites PHPUnit', '5 Comandos Artisan'],
      },
    ],
    deepDive: [
      {
        title: 'Arquitectura Orientada a Servicios de Dominio Transaccionales (ACID)',
        text: 'El backend en Laravel 11 y PHP 8.2 delega toda la lógica crítica a 7 Servicios de Dominio desacoplados (app/Services/) envueltos en transacciones DB::transaction, validados por 14 FormRequests y respaldados por 14 suites automatizadas en PHPUnit 11.',
      },
      {
        title: 'Motor POS Híbrido, Cartera de Créditos y Kardex Valorizado',
        text: 'Combina en una sola transacción repuestos físicos (con cálculo en tiempo real de costo unitario, utilidad y capital invertido en bodega) y mano de obra, soportando pagos mixtos, abonos de cartera y modo Cotización PDF/WhatsApp sin descontar inventario.',
      },
      {
        title: 'Sincronización Tablero Kanban -> Caja y Liquidación Auditable',
        text: 'Conecta las 5 etapas del taller (Recibido -> Listo para Entrega) directamente con el carrito del POS al pasar a caja, gestiona el semáforo preventivo (SOAT, Tecnomecánica y kilometraje de aceite) y ejecuta la liquidación atómica de comisiones por mecánico.',
      },
    ],
    techs: [
      { icon: TbBrandLaravel, name: 'Laravel 11' },
      { icon: FaPhp, name: 'PHP 8.2' },
      { icon: FaReact, name: 'React 19' },
      { icon: RiTailwindCssFill, name: 'Tailwind CSS v4' },
      { icon: PiFileSqlFill, name: 'MariaDB 11.4' },
      { icon: FaDocker, name: 'Docker Compose' },
      { icon: FaGitAlt, name: 'Git' },
    ],
  },
  {
    id: 'api_sm',
    title: 'API_SM',
    subtitle: 'Motor Normativo en Salud (CUPS/CIE-10/EPS) & Inspector HL7 FHIR R4',
    role: 'HealthTech / FHIR',
    architectureTag: 'Microservicio Desacoplado + Traductor HL7 FHIR R4 (Res. 1888)',
    repo: 'https://github.com/alexmargomez/API_SM',
    description:
      'Motor normativo en salud (Django DRF, Vue 3, MariaDB, Redis): catálogos CUPS/CIE-10/EPS, homologación e inspector clínico HL7 FHIR R4 (Res. 1888 IHCE).',
    schemaSteps: [
      {
        layer: '1.Clientes & Sistemas HIS',
        title: 'Vue 3 SPA & HCE Externos',
        detail: 'Visor clínico de 8 pestañas y consumo REST desde historias clínicas',
        items: ['Vue 3 + Pinia SPA', 'Sistemas HIS / HCE', 'Carga Bundles JSON'],
      },
      {
        layer: '2. Capa API & Caché',
        title: 'Django REST Framework + Redis',
        detail: 'Endpoints de alta velocidad con filtrado por vigencia normativa anual',
        items: ['Django 4.2 + DRF', 'Caché Redis', 'Gunicorn Workers'],
      },
      {
        layer: '3. Motores Clínicos',
        title: 'FHIR Inspector & ETL Pandas',
        detail: 'Auto-detección de 4 RDAs (Res. 1888) e importación vectorizada Excel/CSV',
        items: ['fhir_inspector.py', 'importer.py (Pandas)', 'Cruce Normativo Batch'],
      },
      {
        layer: '4. Catálogos Oficiales',
        title: 'MariaDB 11 Optimizada',
        detail: 'Versionamiento histórico de códigos CUPS, CIE-10 y Entidades/EAPB',
        items: ['Catálogo CUPS', 'Catálogo CIE-10', 'Catálogo EPS / EAPB'],
      },
    ],
    deepDive: [
      {
        title: 'Inspector y Traductor Clínico HL7 FHIR R4 (Resolución 1888 / IHCE)',
        text: 'Detecta automáticamente los 4 tipos de Resumen Digital de Atención (RDA Paciente, Consulta Externa, Urgencias y Hospitalización) y traduce recursos FHIR complejos a lenguaje clínico humano estructurado en 8 pestañas (Patient, Encounter, AllergyIntolerance, Condition, Procedure, Composition).',
      },
      {
        title: 'Validación Cruzada en Lote (Batch Cross-Validation) contra SISPRO',
        text: 'Extrae todos los códigos CUPS, CIE-10 y EPS presentes en un Bundle FHIR y ejecuta una validación cruzada en lote contra la base de datos oficial en MariaDB y Redis, detectando códigos inexistentes o discrepancias de vigencia en milisegundos.',
      },
      {
        title: 'Motor ETL Vectorizado & Retrocompatibilidad con HCE Legacy',
        text: 'Procesa actualizaciones masivas de catálogos ministeriales desde archivos Excel/CSV mediante pandas y openpyxl con inserciones por lotes (bulk_create), exponiendo endpoints REST ultrarrápidos compatibles con sistemas en Symfony, Laravel o Node.js.',
      },
    ],
    techs: [
      { icon: FaPython, name: 'Python 3.11' },
      { icon: SiDjango, name: 'Django DRF' },
      { icon: FaVuejs, name: 'Vue 3 + Pinia' },
      { icon: PiFileSqlFill, name: 'MariaDB 11' },
      { icon: SiRedis, name: 'Redis' },
      { icon: FaDocker, name: 'Docker Compose' },
      { icon: FaLinux, name: 'Linux' },
    ],
  },
  {
    id: 'alcontable',
    title: 'alcontable',
    subtitle: 'Estación Contable y Tributaria en DDD + Arquitectura Hexagonal',
    role: 'Java 21 / DDD',
    architectureTag: 'DDD Táctico (6 Bounded Contexts) + Hexagonal + Patrones GoF',
    repo: 'https://github.com/alexmargomez/alcontable',
    description:
      'Estación contable y tributaria en DDD + Arquitectura Hexagonal (Java 21, Spring Boot 3, Vue 3): auditoría UGPP, Exógena DIAN, Sanciones y Ley 2277/RST.',
    schemaSteps: [
      {
        layer: '1. Estación Contable',
        title: 'Vue 3 + TypeScript SPA',
        detail: '5 módulos interactivos, carga en lote desde Excel/CSV y radar DIAN',
        items: ['Vue 3 + TS + Vite', 'Importador Lote CSV', 'Papeles de Trabajo'],
      },
      {
        layer: '2. Adaptadores Primarios',
        title: 'Spring Boot 3.3 (Java 21)',
        detail: 'Controladores REST con Virtual Threads y DTOs inmutables (Records)',
        items: ['Java 21 Virtual Threads', 'Spring Boot 3.3.4', 'BigDecimal HALF_UP'],
      },
      {
        layer: '3. Núcleo DDD & GoF',
        title: '6 Bounded Contexts + GoF',
        detail: 'Patrones Strategy, Specification y Value Objects (MoneyCOP, NitVO)',
        items: ['payroll & ugpp', 'exogena & sanctions', 'taxplanning & portfolio'],
      },
      {
        layer: '4. Adaptadores Secundarios',
        title: 'JPA / MariaDB 11 & JUnit 5',
        detail: 'Expediente digital de papeles de trabajo, catálogo DANE y PUC 6 dígitos',
        items: ['MariaDB 11 LTS', 'DANE DIVIPOLA', 'Asientos PUC Cuadrados'],
      },
    ],
    deepDive: [
      {
        title: 'DDD Táctico (6 Bounded Contexts) sobre Java 21 LTS & Spring Boot 3.3',
        text: 'Organiza el dominio contable y tributario colombiano en 6 contextos delimitados (portfolio, payroll, exogena, taxplanning, sanctions y shared) usando aritmética exacta BigDecimal (RoundingMode.HALF_UP) y Virtual Threads.',
      },
      {
        title: 'Patrones GoF & DDD: Strategy, Specification y Value Objects',
        text: 'Implementa Value Objects inmutables (MoneyCOP, NitVO con validación matemática Módulo 11 DIAN), Strategy Pattern (Law2101WorkingHoursStrategy para reducción gradual de jornada 240h -> 210h) y Specification Pattern (tope 40% UGPP Ley 1393 y exoneración Art. 114-1 E.T.).',
      },
      {
        title: '5 Motores Forenses: UGPP, Exógena, PUC, Ley 2277/RST y Sanciones DIAN',
        text: 'Incluye auditor masivo de nómina con comprobante contable PUC a 6 dígitos cuadrado al centavo, pre-auditor de Exógena (Formatos 1001/1007 + homologador DANE DIVIPOLA), comparador Ordinario vs SIMPLE (RST) y liquidador forense de sanciones DIAN (Art. 640-644 E.T. + Formulario 490).',
      },
    ],
    techs: [
      { icon: FaJava, name: 'Java 21 LTS' },
      { icon: SiSpringboot, name: 'Spring Boot 3.3' },
      { icon: FaVuejs, name: 'Vue 3 + TS' },
      { icon: PiFileSqlFill, name: 'MariaDB 11' },
      { icon: FaDocker, name: 'Docker Compose' },
      { icon: FaLinux, name: 'Linux' },
      { icon: FaGitAlt, name: 'Git' },
    ],
  },
]

const Projects = ({ id, onClickDown }) => {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (selectedProject) {
      document.body.dataset.modalOpen = 'true'
    } else {
      delete document.body.dataset.modalOpen
    }
    return () => {
      delete document.body.dataset.modalOpen
    }
  }, [selectedProject])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  return (
    <div
      id={id}
      className='h-dvh text-white text-center pt-20 sm:pt-22 md:pt-19 pb-2 md:pb-3 flex flex-col justify-between items-center px-3 sm:px-6 overflow-hidden'
    >
      {/* Encabezado de Sección */}
      <div className="flex flex-col items-center space-y-1">
        <span className="px-3 py-0.5 rounded-full bg-[#ff6500]/15 border border-[#ff6500]/40 text-[#ff6500] text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
          Portafolio & Arquitectura
        </span>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight">
          Proyectos <span className="text-[#ff6500]">Destacados</span>
        </h1>
        <p className="text-[10px] sm:text-xs text-gray-400">
          Haz clic en cualquier proyecto para explorar su <strong className="text-gray-200">arquitectura profunda y esquema técnico</strong>
        </p>
      </div>

      {/* Grid Único con los 6 Proyectos Estrella */}
      <div className='flex-1 flex flex-col justify-center items-center w-full max-w-6xl my-1 sm:my-2 overflow-hidden'>
        <div className='grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-3.5 w-full'>
          {PROJECTS_LIST.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
              className='group/card bg-white/5 border border-white/10 hover:border-[#ff6500]/70 hover:bg-white/[0.08] transition-all rounded-2xl p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-between text-start backdrop-blur-sm shadow-lg cursor-pointer'
            >
              <div>
                <div className='flex justify-between items-start gap-1.5 mb-1 sm:mb-1.5'>
                  <h2 className='font-bold text-xs sm:text-base md:text-lg text-white group-hover/card:text-[#ff6500] transition-colors leading-tight truncate'>
                    {project.title}
                  </h2>
                  <div className='flex items-center gap-1.5 shrink-0'>
                    <span className='hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#ff6500]/20 border border-[#ff6500]/40 text-[#ff6500] text-[9px] sm:text-[10px] font-semibold'>
                      {project.role}
                    </span>
                    <a
                      href={project.repo}
                      target='_blank'
                      rel='noopener noreferrer'
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`GitHub ${project.title}`}
                      className='text-gray-300 hover:text-[#ff6500] transition-colors'
                    >
                      <FaGithub className='text-base sm:text-xl' />
                    </a>
                  </div>
                </div>

                <span className='inline-block sm:hidden mb-1 px-1.5 py-0.2 rounded-full bg-[#ff6500]/20 border border-[#ff6500]/40 text-[#ff6500] text-[8.5px] font-semibold'>
                  {project.role}
                </span>

                <p className='text-[10px] sm:text-xs text-gray-300 leading-snug line-clamp-2 sm:line-clamp-3'>
                  {project.description}
                </p>
              </div>

              <div className='flex items-center justify-between gap-1 pt-1.5 sm:pt-2.5 mt-1.5 sm:mt-2.5 border-t border-white/10'>
                <div className='flex flex-wrap items-center gap-1 sm:gap-1.5 overflow-hidden'>
                  {project.techs.slice(0, 5).map((tech) => (
                    <div
                      key={tech.name}
                      className='relative group p-1 sm:p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200'
                    >
                      {React.createElement(tech.icon, { className: 'text-[11px] sm:text-sm md:text-base' })}
                      <span className='tooltip z-30'>{tech.name}</span>
                    </div>
                  ))}
                </div>

                <span className='inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full bg-[#ff6500]/15 group-hover/card:bg-[#ff6500] border border-[#ff6500]/40 text-[#ff6500] group-hover/card:text-white text-[9px] sm:text-[11px] font-semibold transition-all shrink-0'>
                  <FaProjectDiagram className='text-[10px] sm:text-xs' />
                  <span className='hidden sm:inline'>Arquitectura</span>
                  <span className='sm:hidden'>Esquema</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flecha hacia abajo aislada del layout */}
      <div className='h-9 sm:h-10 shrink-0 flex justify-center items-center'>
        <FaAngleDown className="text-3xl sm:text-4xl iconDownUp cursor-pointer" onClick={onClickDown}/>
      </div>

      {/* Modal de Arquitectura y Esquema Técnico */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            data-modal-content="true"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#0b1636] border border-[#ff6500]/50 shadow-2xl p-4 sm:p-6 md:p-7 text-start text-white space-y-5"
          >
            {/* Cabecera del Modal */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ff6500]/20 border border-[#ff6500]/50 text-[#ff6500] text-xs font-semibold">
                    {selectedProject.role}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-gray-200 text-[11px] font-medium">
                    {selectedProject.architectureTag}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#ff6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-semibold transition-colors shadow-md"
                >
                  <FaGithub className="text-base sm:text-lg" />
                  <span className="hidden sm:inline">Repositorio</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Cerrar modal"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white cursor-pointer transition-colors"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>
            </div>

            {/* Esquema Visual de Arquitectura (Flujo de Capas) */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <FaProjectDiagram className="text-[#ff6500] text-base sm:text-lg" />
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#ff6500]">
                  Esquema de Arquitectura & Flujo de Datos
                </h3>
              </div>

              <div className="bg-[#070e24] border border-white/10 rounded-2xl p-3.5 sm:p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 sm:gap-3 items-stretch">
                  {selectedProject.schemaSteps.map((step, index) => (
                    <div key={step.title} className="relative flex flex-col justify-between bg-white/5 border border-white/15 hover:border-[#ff6500]/60 rounded-xl p-3 transition-colors">
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff6500]">
                            {step.layer}
                          </span>
                          {index < selectedProject.schemaSteps.length - 1 && (
                            <FaArrowRight className="hidden md:inline text-[#ff6500]/70 text-xs" />
                          )}
                        </div>
                        <h4 className="font-bold text-xs sm:text-sm text-white leading-snug mb-1">
                          {step.title}
                        </h4>
                        <p className="text-[11px] text-gray-300 leading-snug mb-2">
                          {step.detail}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                        {step.items.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded-md bg-[#ff6500]/15 border border-[#ff6500]/30 text-[10px] text-gray-100 font-mono"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Explicación Profunda de Arquitectura */}
            <div className="space-y-2.5">
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#ff6500]">
                Ingeniería Detrás del Proyecto
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {selectedProject.deepDive.map((point) => (
                  <div
                    key={point.title}
                    className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4 flex items-start gap-3"
                  >
                    <FaCheckCircle className="text-[#ff6500] text-sm sm:text-base mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-white mb-0.5">
                        {point.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {point.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack Tecnológico del Proyecto */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.techs.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs text-gray-200 font-medium"
                  >
                    {React.createElement(tech.icon, { className: 'text-[#ff6500] text-sm' })}
                    {tech.name}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-1.5 rounded-full border border-white/25 hover:bg-white hover:text-[#09122c] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects