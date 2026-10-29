import React, { useState } from 'react'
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
  FaLayerGroup,
  FaServer,
} from "react-icons/fa";
import { FaAngleDown, FaGolang } from "react-icons/fa6";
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
  SiFastapi,
  SiPydantic,
} from "react-icons/si";
import '../styles/movements.css'

const PROJECT_CATEGORIES = [
  {
    id: 'fullstack',
    label: 'FullStack & Plataformas',
    shortLabel: 'FullStack (4)',
    icon: FaLayerGroup,
    projects: [
      {
        title: 'ALpanel — Orquestador VPS & Docker',
        role: 'FullStack / Hexagonal',
        repo: 'https://github.com/alexmargomez/ALpanel',
        description:
          'Panel autoalojado para servidores Linux VPS en Arquitectura Hexagonal. Destaca por su Escudo DDoS / Rate-Limiter dinámico por CPU (< 1ms en RAM), Ring Buffer con Backpressure para logs, orquestación Docker Compose, métricas en vivo por WebSockets, SSL y backups SQL.',
        techs: [
          { icon: FaNodeJs, name: 'Node.js' },
          { icon: SiTypescript, name: 'TypeScript' },
          { icon: SiFastify, name: 'Fastify' },
          { icon: FaVuejs, name: 'Vue 3' },
          { icon: FaDocker, name: 'Docker' },
          { icon: PiFileSqlFill, name: 'SQL' },
          { icon: SiPrisma, name: 'Prisma' },
          { icon: SiJest, name: 'Jest' },
          { icon: FaLinux, name: 'Linux' },
        ],
      },
      {
        title: 'FactuPOS — Sistema POS y Taller',
        role: 'FullStack',
        repo: 'https://github.com/alexmargomez/Factupos',
        description:
          'Sistema integral Punto de Venta (POS), inventario valorizado, cotizaciones, cartera y tablero Kanban para órdenes de trabajo. Incluye liquidación de comisiones, alertas por WhatsApp y arquitectura Docker con Laravel 11 y React 19.',
        techs: [
          { icon: TbBrandLaravel, name: 'Laravel 11' },
          { icon: FaPhp, name: 'PHP 8.2' },
          { icon: FaReact, name: 'React 19' },
          { icon: RiTailwindCssFill, name: 'Tailwind CSS' },
          { icon: PiFileSqlFill, name: 'MariaDB / SQL' },
          { icon: FaDocker, name: 'Docker' },
          { icon: FaGitAlt, name: 'Git' },
        ],
      },
      {
        title: 'Plataforma Zapatoqueando',
        role: 'FullStack / Hexagonal',
        repo: 'https://github.com/alexmargomez/Servidor_Zapatoqueando',
        description:
          'Plataforma interactiva y autogestionable de turismo y cartografía territorial con mapas dinámicos (Leaflet/OpenStreetMap), trazado de rutas GeoJSON y backoffice administrativo en Node.js y TypeScript bajo Arquitectura Hexagonal.',
        techs: [
          { icon: FaNodeJs, name: 'Node.js' },
          { icon: SiExpress, name: 'Express.js' },
          { icon: SiTypescript, name: 'TypeScript' },
          { icon: FaVuejs, name: 'Vue 3' },
          { icon: RiTailwindCssFill, name: 'Tailwind CSS' },
          { icon: SiPrisma, name: 'Prisma ORM' },
          { icon: PiFileSqlFill, name: 'PostgreSQL' },
          { icon: FaDocker, name: 'Docker' },
          { icon: SiJest, name: 'Jest' },
        ],
      },
      {
        title: 'API SM — Tablas SISPRO & FHIR',
        role: 'FullStack',
        repo: 'https://github.com/alexmargomez/API_SM',
        description:
          'API REST y visor interactivo de Tablas de Referencia de Minsalud / SISPRO (catálogos normativos de códigos CUPS, CIE-10, Entidades y medicamentos) junto con validador e inspector de Bundles HL7 FHIR (Res. 1888). Desarrollado con Python, Django, Vue 3, MariaDB y Docker.',
        techs: [
          { icon: FaPython, name: 'Python' },
          { icon: SiDjango, name: 'Django' },
          { icon: FaVuejs, name: 'Vue 3' },
          { icon: PiFileSqlFill, name: 'MariaDB / SQL' },
          { icon: FaDocker, name: 'Docker' },
          { icon: FaLinux, name: 'Linux' },
          { icon: FaGitAlt, name: 'Git' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Arquitectura Backend & APIs',
    shortLabel: 'Backend & APIs (4)',
    icon: FaServer,
    projects: [
      {
        title: 'ColombiaLex API — RegTech & GovTech',
        role: 'Java 21 / DDD',
        repo: 'https://github.com/alexmargomez/ColombiaLex_API',
        description:
          'Motor normativo colombiano en Java 21, Spring Boot 3.3, Vue 3 y MariaDB 11 bajo Arquitectura Hexagonal y DDD Táctico. Calcula Nómina (Ley 2101), liquidación laboral CST, validación DIAN (Módulo 11 / UVT), festivos Ley Emiliani y DIVIPOLA.',
        techs: [
          { icon: FaJava, name: 'Java 21' },
          { icon: SiSpringboot, name: 'Spring Boot 3.3' },
          { icon: FaVuejs, name: 'Vue 3' },
          { icon: PiFileSqlFill, name: 'MariaDB 11' },
          { icon: FaDocker, name: 'Docker' },
          { icon: FaLinux, name: 'Linux' },
          { icon: FaGitAlt, name: 'Git' },
        ],
      },
      {
        title: 'DocForge API — Motor PDF en Memoria',
        role: 'Go 1.22 / Hexagonal',
        repo: 'https://github.com/alexmargomez/DocForge_API',
        description:
          'Motor de generación de documentos PDF 1.4 nativo en memoria (< 20 MB RAM, Zero Disk I/O) en Go 1.22 con Arquitectura Hexagonal y Worker Pool. Genera facturas A4, tirillas POS térmicas (80/58mm), QR vectorial y firma HMAC-SHA256.',
        techs: [
          { icon: FaGolang, name: 'Go 1.22 (Golang)' },
          { icon: FaDocker, name: 'Docker' },
          { icon: FaLinux, name: 'Linux' },
          { icon: FaGitAlt, name: 'Git' },
        ],
      },
      {
        title: 'DataGuard API — Privacidad PII/PHI',
        role: 'FastAPI / GoF',
        repo: 'https://github.com/alexmargomez/DataGuard_API',
        description:
          'Motor de privacidad, tokenización PII/PHI (Ley 1581 Habeas Data & HIPAA) y análisis forense binario en Python 3.12, FastAPI y Pydantic v2. Implementa patrones GoF (Visitor, Decorator, Chain of Responsibility) y Entropía de Shannon.',
        techs: [
          { icon: FaPython, name: 'Python 3.12' },
          { icon: SiFastapi, name: 'FastAPI' },
          { icon: SiPydantic, name: 'Pydantic v2' },
          { icon: FaDocker, name: 'Docker' },
          { icon: FaLinux, name: 'Linux' },
          { icon: FaGitAlt, name: 'Git' },
        ],
      },
      {
        title: 'HookRelay API — Gateway de Webhooks',
        role: 'TS / Resiliencia',
        repo: 'https://github.com/alexmargomez/HookRelay_API',
        description:
          'Gateway transaccional de Webhooks con Circuit Breaker (State Pattern), Exponential Backoff con Full Jitter, firma criptográfica HMAC-SHA256 y Dead-Letter Queue (DLQ). Construido en Node.js 20, TypeScript 5 y Fastify.',
        techs: [
          { icon: FaNodeJs, name: 'Node.js 20' },
          { icon: SiTypescript, name: 'TypeScript 5' },
          { icon: SiFastify, name: 'Fastify' },
          { icon: SiPrisma, name: 'Prisma' },
          { icon: PiFileSqlFill, name: 'SQL' },
          { icon: SiJest, name: 'Jest' },
          { icon: FaDocker, name: 'Docker' },
        ],
      },
    ],
  },
]

const Projects = ({ id, onClickDown }) => {
  const [activeTab, setActiveTab] = useState('fullstack')
  const currentCategory =
    PROJECT_CATEGORIES.find((cat) => cat.id === activeTab) || PROJECT_CATEGORIES[0]

  return (
    <div
      id={id}
      className='h-dvh text-white text-center pt-21 sm:pt-22 md:pt-19 pb-2 md:pb-3 flex flex-col justify-between items-center px-3 sm:px-6 overflow-hidden'
    >
      {/* Encabezado de Sección + Selector de Pestañas */}
      <div className="flex flex-col items-center space-y-1.5 w-full max-w-6xl">
        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#ff6500]/15 border border-[#ff6500]/40 text-[#ff6500] text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
              8 Proyectos Estrella
            </span>
            <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              Proyectos <span className="text-[#ff6500]">Destacados</span>
            </h1>
          </div>

          {/* Selector de Pestañas Limpio */}
          <div
            role="tablist"
            aria-label="Categorías de proyectos"
            className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/15 backdrop-blur-md"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeTab === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(category.id)}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs md:text-sm font-semibold cursor-pointer transition-all ${
                    isActive
                      ? 'bg-[#ff6500] text-white shadow-md'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {React.createElement(category.icon, { className: 'text-xs sm:text-sm' })}
                  <span className="hidden sm:inline">{category.label}</span>
                  <span className="sm:hidden">{category.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Grid de 4 Proyectos de la Pestaña Activa */}
      <div className='flex-1 flex flex-col justify-center items-center w-full max-w-6xl my-1 sm:my-2 overflow-hidden'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-1.5 sm:gap-3 md:gap-3.5 w-full'>
          {currentCategory.projects.map((project) => (
            <div
              key={project.title}
              className='bg-white/5 border border-white/10 hover:border-[#ff6500]/60 transition-all rounded-2xl p-2.5 sm:p-4 md:p-4.5 flex flex-col justify-between text-start backdrop-blur-sm shadow-lg'
            >
              <div>
                <div className='flex justify-between items-start gap-2 mb-0.5 sm:mb-1.5'>
                  <h2 className='font-bold text-xs sm:text-base md:text-lg text-white leading-snug'>
                    {project.title}
                  </h2>
                  <div className='flex items-center gap-1.5 sm:gap-2 shrink-0'>
                    <span className='px-2 py-0.5 rounded-full bg-[#ff6500]/20 border border-[#ff6500]/40 text-[#ff6500] text-[9px] sm:text-xs font-semibold'>
                      {project.role}
                    </span>
                    <a
                      href={project.repo}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`GitHub ${project.title}`}
                      className='text-white hover:text-[#ff6500] transition-colors'
                    >
                      <FaGithub className='text-lg sm:text-2xl' />
                    </a>
                  </div>
                </div>

                <p className='text-[10.5px] sm:text-xs md:text-sm text-gray-300 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none'>
                  {project.description}
                </p>
              </div>

              <div className='flex flex-wrap items-center gap-1 sm:gap-2 pt-1.5 sm:pt-2.5 mt-1 sm:mt-2.5 border-t border-white/10'>
                {project.techs.map((tech) => (
                  <div
                    key={tech.name}
                    className='relative group p-1 sm:p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 hover:text-[#ff6500] hover:border-[#ff6500]/50 transition-colors'
                  >
                    {React.createElement(tech.icon, { className: 'text-xs sm:text-base md:text-lg' })}
                    <span className='tooltip z-30'>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className='hidden md:flex justify-center items-center pt-3'>
          <a
            href='https://github.com/alexmargomez?tab=repositories'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/30 bg-white/5 hover:bg-white hover:text-[#09122c] font-semibold text-xs sm:text-sm transition-colors'
          >
            <FaGithub className='text-lg' />
            <span>Ver todos los repositorios en GitHub</span>
          </a>
        </div>
      </div>

      {/* Flecha hacia abajo aislada del layout */}
      <div className='h-9 sm:h-11 shrink-0 flex justify-center items-center'>
        <FaAngleDown className="text-3xl sm:text-4xl iconDownUp cursor-pointer" onClick={onClickDown}/>
      </div>
    </div>
  )
}

export default Projects