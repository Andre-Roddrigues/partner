"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  ArrowRight,
  GraduationCap,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { getLatestCourses, Course } from "./last-courses";

export function LatestCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  useEffect(() => {
    async function loadCourses() {
      try {
        const latestCourses = await getLatestCourses(20);
        // Filtra apenas cursos online
        const onlineCourses = latestCourses.filter(
          course => course.tipocurso?.toLowerCase() === "online"
        );
        setCourses(onlineCourses.slice(0, 8));
      } catch (error) {
        console.error("Erro ao carregar cursos:", error);
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(4);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(courses.length / itemsPerPage);
  const currentCourses = courses.slice(currentIndex, currentIndex + itemsPerPage);

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < courses.length) {
      setCurrentIndex(currentIndex + itemsPerPage);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentIndex - itemsPerPage >= 0) {
      setCurrentIndex(currentIndex - itemsPerPage);
    } else {
      setCurrentIndex(Math.max(0, courses.length - itemsPerPage));
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR");
  };

  // Calcular desconto baseado no valor do campo "desconto"
  // 0 = 0% desconto
  // 0.5 = 50% desconto
  // 1 = 100% desconto
  // 0.10 = 10% desconto
  const calculateDiscount = (descontoValue: string, originalPrice: number, discountedPrice: number) => {
    // Se desconto for "1" (100%), retorna 100%
    if (descontoValue === "1") return 100;
    
    // Se desconto for "0", retorna 0%
    if (descontoValue === "0") return 0;
    
    // Converte o valor do desconto para número (ex: "0.5" -> 0.5)
    const discountPercent = parseFloat(descontoValue);
    
    // Se for um número válido entre 0 e 1, calcula a porcentagem
    if (!isNaN(discountPercent) && discountPercent > 0 && discountPercent < 1) {
      return Math.round(discountPercent * 100);
    }
    
    // Fallback: calcula baseado nos preços
    if (originalPrice > discountedPrice) {
      return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
    }
    
    return 0;
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Últimos Cursos</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Aprenda com os melhores
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Carregando cursos disponíveis...
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse">
                <div className="h-48 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                  <div className="flex justify-between pt-3">
                    <div className="h-6 bg-gray-200 rounded w-1/3" />
                    <div className="h-8 bg-gray-200 rounded w-1/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (courses.length === 0) {
    return (
      <section className="py-16 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">Nenhum curso online disponível no momento</h3>
          <p className="text-gray-500 mt-2">Volte mais tarde para ver nossos cursos</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Cursos Online</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Aprenda de onde estiver
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Cursos 100% online para você estudar no seu ritmo
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Setas de navegação */}
            {courses.length > itemsPerPage && (
              <div className="flex gap-2 mr-2">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm"
                  aria-label="Próximo"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}
            <Link href="https://unitec.ac.mz/cursos">
              <Button variant="outline" className="hidden text-midnight sm:flex">
                Ver todos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Grid de cursos com animação de slide */}
        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {currentCourses.map((course, index) => {
              const discount = calculateDiscount(course.desconto, course.valor, course.valorDescontado);
              const totalStudents = course.CursoRegistados?.length || 0;
              const imageUrl = course.Imagens?.[0]?.url || null;

              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Imagem */}
                  <div className="relative h-48 overflow-hidden">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={course.nome}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <GraduationCap size={48} className="text-white/60" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    {discount > 0 && (
                      <div className="absolute top-3 right-3">
                        <span className="text-xs font-semibold px-2 py-1 bg-green-500 text-white rounded-lg">
                          -{discount}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Conteúdo */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-blue-light font-medium uppercase">
                        {course.categoria}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {course.nome}
                    </h3>

                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                      {course.objectivo || course.descricao?.substring(0, 80) || "Curso de qualidade para você"}
                    </p>

                    <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{course.duracao}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <span className="text-2xl font-bold text-midnight">
                           {formatPrice(course.valorDescontado)}MT
                        </span>
                        {discount > 0 && (
                          <span className="text-sm text-gray-400 line-through ml-2">
                             {formatPrice(course.valor)}MT
                          </span>
                        )}
                      </div>
                      <Link href={`https://unitec.ac.mz/cursos/${course.id}`}>
                        <Button size="sm" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                          Ver curso
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Indicadores de página */}
        {courses.length > itemsPerPage && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx * itemsPerPage)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / itemsPerPage) === idx
                    ? "w-8 bg-blue-600"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Ir para página ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Botão mobile */}
        <div className="text-center mt-8 sm:hidden">
          <Link href="/cursos">
            <Button variant="outline">
              Ver todos os cursos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}