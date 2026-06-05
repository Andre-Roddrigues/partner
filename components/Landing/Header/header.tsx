// components/Header.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/#como-funciona", label: "Como Funciona" },
    { href: "/#cursos", label: "Cursos" },
    { href: "/#eventos", label: "Eventos" },
    { href: "/#sobre-produtos", label: "Sobre Produtos" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    if (href.includes("#")) return pathname === "/";
    return pathname === href;
  };

  return (
    <>
      {/* Header principal */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          hasScrolled
            ? "bg-white/95 backdrop-blur-2xl shadow-lg border-b border-gray-100"
            : "bg-white shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo - Esquerda */}
            <div className="flex items-center gap-2">
              <button
                className="lg:hidden text-gray-700 focus:outline-none hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir menu"
              >
                <Menu className="h-6 w-6" />
              </button>
              <Link href="/" className="flex items-center gap-2 group">
                <Image
                  height={40}
                  width={40}
                  src="/images/unitecheader.png"
                  alt="Unitec"
                  className="object-contain"
                />
                <span className="hidden sm:inline-block text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Unitec
                </span>
              </Link>
            </div>

            {/* Navegação desktop - Centralizada */}
            <nav className="hidden lg:flex items-center justify-center space-x-1 absolute left-1/2 transform -translate-x-1/2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive(link.href)
                      ? "text-blue-600"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Ações da direita - Botão de CTA */}
            <div className="flex items-center gap-3">
              <Link href="/contacto">
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md hover:shadow-lg transition-all"
                >
                  Fale Conosco
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Mobile Melhorado */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-2xl animate-slide-in">
            <div className="flex flex-col h-full">
              {/* Cabeçalho do menu mobile */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Image
                    height={36}
                    width={36}
                    src="/images/unitecheader.png"
                    alt="Unitec"
                  />
                  <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Unitec
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Links de navegação mobile */}
              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                        isActive(link.href)
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Botão CTA no mobile */}
                <div className="mt-6 p-4">
                  <Link href="/contacto" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                      Fale Conosco
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Estilos CSS para animações */}
      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}