"use client";

import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Github
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import UnitecFooterNew from "@/public/images/UnitecFooterNew.png"
import PrivacyPolicyModal from "./politicadeprovacidade";

export default function Footer() {
  return (
    <footer className="w-full flex justify-center items-center bg-gray-900 text-white pt-14">
      {/* Wave divider */}
      
      <div className=" mx-auto px-4">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="mb-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
             <Image src={UnitecFooterNew} alt={""} width={104} />
            </h3>
            <p className="text-gray-400 mb-6">Conectando o Presente ao Futuro.<span className="opacity-0">{" com excelência e inovação"}</span></p>
            <div className="flex space-x-4">
              <Link 
                href="https://facebook.com/unitecm" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 text-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link 
                href="https://instagram.com/unitecs_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-600 text-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://x.com/unitec_go"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 text-xl transition-all duration-300 hover:-translate-y-1"
                aria-label="X (Twitter)"
                title="X (Twitter)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="24" height="24" viewBox="0 0 48 48">
                  <polygon fill="#616161" points="41,6 9.929,42 6.215,42 37.287,6"></polygon><polygon fill="#fff" fillRule="evenodd" points="31.143,41 7.82,7 16.777,7 40.1,41" clipRule="evenodd"></polygon><path fill="#616161" d="M15.724,9l20.578,30h-4.106L11.618,9H15.724 M17.304,6H5.922l24.694,36h11.382L17.304,6L17.304,6z"></path>
                </svg>
              </Link>

              <Link 
                href="https://youtube.com/@unitec_go" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 text-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Youtube className="w-5 h-5" />
              </Link>
              
            </div>
            <div className="md:flex hidden flex-col mb-2 items-left mt-2">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Unitec. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6">
            <PrivacyPolicyModal />
          </div>
        </div>
            {/* <div className="flex w-full mt-6 md:w-auto">
              <input 
                type="email" 
                placeholder="Seu email" 
                className="px-4 py-3 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-600 w-full"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-r-lg font-medium transition duration-300">
                Novidades
              </button>
            </div> */}
          </div>
          
          {/* Quick links */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">Links Rápidos</h3>
            <ul className="space-y-3">
              {/* <li>
                <Link 
                  href="/formador/painel" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Painel
                </Link>
              </li> */}
              <li>
                <Link 
                  href="/formador/ebooks" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Livros
                </Link>
              </li>
              <li>
                <Link 
                  href="/formador/ganhos" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Saldo
                </Link>
              </li>
              <li>
                <Link 
                  href="/formador/perfil" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Perfil
                </Link>
              </li>
              <li>
                <Link 
                  href="/formador/cursos" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Cursos
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">Serviços</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="https://unitec.ac.mz/cursos" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Unitec Cursos
                </Link>
              </li>
              <li>
                <Link 
                  href="https://unibooks.unitec.ac.mz/" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Unitec Livros
                </Link>
              </li>
              <li>
                <Link 
                  href="https://unimentor.unitec.ac.mz/" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Unitec Mentoria
                </Link>
              </li>
              <li>
                <Link 
                  href="https://univents.unitec.ac.mz/" 
                  className="text-gray-400 hover:text-white pb-1 relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  Unitec Eventos
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact info */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">Contactos</h3>
            <ul className="space-y-4">
              <li className="flex items-start group transition-all duration-300 hover:translate-x-1">
                <span className="text-blue-500 mr-3 mt-1"><MapPin className="w-5 h-5" /></span>
                <span className="text-gray-400">Av. Salvador Allende Nº 60<br />Maputo, Moçambique</span>
              </li>
              <li className="flex items-center group transition-all duration-300 hover:translate-x-1">
                <span className="text-blue-500 mr-3"><Phone className="w-5 h-5" /></span>
                <span className="text-gray-400">+258 870 088 787</span>
              </li>
              <li className="flex items-center group transition-all duration-300 hover:translate-x-1">
                <span className="text-blue-500 mr-3"><Mail className="w-5 h-5" /></span>
                <span className="text-gray-400">suporte@unitec.co</span>
              </li>
              <li className="flex items-center group transition-all duration-300 hover:translate-x-1">
                <span className="text-blue-500 mr-3"><Clock className="w-5 h-5" /></span>
                <span className="text-gray-400">Seg-Sex: 8:00 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="md:hidden flex flex-col mb-2 items-center mt-2">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Unitec. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6">
            <PrivacyPolicyModal />
          </div>
        </div>
      </div>
    </footer>
  );
}