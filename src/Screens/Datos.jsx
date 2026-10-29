import React from 'react'
import { FaAngleDown, FaGolang } from "react-icons/fa6";
import {
  FaArrowAltCircleDown,
  FaDatabase,
  FaRobot,
  FaDocker,
  FaLinux,
  FaJava,
  FaPython,
  FaPhp,
  FaCubes,
} from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import Foto from '../assets/yo.jpg'
import Pdf from '../path/CV.pdf'

const HIGHLIGHTS = [
  { icon: FaCubes, label: 'Arquitectura Hexagonal & DDD' },
  { icon: FaJava, label: 'Java 21 & Spring Boot' },
  { icon: FaGolang, label: 'Go (Golang)' },
  { icon: FaPython, label: 'Python & FastAPI / Django' },
  { icon: SiTypescript, label: 'TypeScript & Node.js' },
  { icon: FaPhp, label: 'PHP (Symfony / Laravel)' },
  { icon: FaDatabase, label: 'Optimización SQL' },
  { icon: FaLinux, label: 'Infraestructura Linux' },
  { icon: FaDocker, label: 'Docker' },
  { icon: FaRobot, label: 'Agentes de IA' },
]

const Datos = ({ id, onClickDown }) => {
  return (
    <div
      id={id}
      className='h-dvh text-white text-center pt-22 sm:pt-24 md:pt-20 pb-3 md:pb-4 flex flex-col justify-between items-center px-4 sm:px-6 overflow-hidden'
    >
      {/* Encabezado de Sección */}
      <div className="flex flex-col items-center space-y-1.5">
        <span className="px-3 py-0.5 rounded-full bg-[#ff6500]/15 border border-[#ff6500]/40 text-[#ff6500] text-xs font-semibold uppercase tracking-wider">
          Perfil Profesional
        </span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
          Sobre <span className="text-[#ff6500]">mí</span>
        </h1>
      </div>

      {/* Tarjeta Principal Glassmorphism */}
      <div className='flex-1 flex flex-col justify-center items-center w-full max-w-4xl my-2'>
        <div className='w-full bg-white/5 border border-white/10 rounded-3xl p-4 sm:p-7 md:p-9 backdrop-blur-sm shadow-2xl flex flex-col md:flex-row items-center gap-4 md:gap-8'>
          {/* Foto de Perfil */}
          <div className='shrink-0 flex justify-center items-center'>
            <div className='p-1.5 rounded-full bg-gradient-to-tr from-[#ff6500] to-white/30 shadow-xl'>
              <img
                src={Foto}
                alt="Alexmar Gómez"
                className='rounded-full w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 object-cover border-4 border-[#09122c]'
              />
            </div>
          </div>

          {/* Información y Badges */}
          <div className='flex flex-col items-center md:items-start text-center md:text-start space-y-2.5 sm:space-y-3.5'>
            <div className='flex flex-wrap justify-center md:justify-start gap-1.5 sm:gap-2'>
              {HIGHLIGHTS.map((item) => (
                <span
                  key={item.label}
                  className='inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] sm:text-xs text-gray-200 font-medium'
                >
                  {React.createElement(item.icon, { className: 'text-[#ff6500] shrink-0' })}
                  {item.label}
                </span>
              ))}
            </div>

            <p className='text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed'>
              Desarrollador de Software Backend y Full Stack con más de <strong className='text-white'>2 años de experiencia</strong>. Especializado en <strong className='text-white'>Arquitectura Hexagonal, DDD y Patrones de Diseño GoF</strong>, construcción de motores y APIs de alto rendimiento con <strong className='text-white'>Java 21 (Spring Boot), Go (Golang), Python (FastAPI / Django), TypeScript (Node.js / Fastify) y PHP (Symfony / Laravel)</strong>, interfaces en <strong className='text-white'>React y Vue 3</strong>, optimización de reportes y bases de datos <strong className='text-white'>SQL</strong>, administración de infraestructura <strong className='text-white'>Linux</strong>, contenedores <strong className='text-white'>Docker</strong> y automatización con <strong className='text-[#ff6500]'>Agentes de IA</strong>.
            </p>

            <div className='pt-0.5'>
              <a
                href={Pdf}
                download
                className='inline-flex items-center space-x-2 px-6 py-2 sm:py-2.5 rounded-full bg-[#ff6500] hover:bg-[#e05800] text-white font-semibold text-xs sm:text-sm md:text-base shadow-lg cursor-pointer transition-all'
              >
                <FaArrowAltCircleDown className='text-lg' />
                <span>Descargar CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Flecha hacia abajo aislada del layout */}
      <div className='h-10 sm:h-12 shrink-0 flex justify-center items-center'>
        <FaAngleDown className="text-3xl sm:text-4xl iconDownUp cursor-pointer" onClick={onClickDown}/>
      </div>
    </div>
  )
}

export default Datos