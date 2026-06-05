"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  MapPin, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Ticket,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { getLatestEvents, Event, formatEventDate, getLowestTicketPrice, formatPrice } from "./last-event";

export function LatestEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  useEffect(() => {
    async function loadEvents() {
      try {
        const latestEvents = await getLatestEvents(20);
        // Filtra apenas eventos com tickets disponíveis
        const availableEvents = latestEvents.filter(
          (          event: { tickets: string | any[]; }) => event.tickets && event.tickets.length > 0
        );
        setEvents(availableEvents.slice(0, 8));
      } catch (error) {
        console.error("Erro ao carregar eventos:", error);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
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

  const totalPages = Math.ceil(events.length / itemsPerPage);
  const currentEvents = events.slice(currentIndex, currentIndex + itemsPerPage);

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < events.length) {
      setCurrentIndex(currentIndex + itemsPerPage);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentIndex - itemsPerPage >= 0) {
      setCurrentIndex(currentIndex - itemsPerPage);
    } else {
      setCurrentIndex(Math.max(0, events.length - itemsPerPage));
    }
  };

  const isEventUpcoming = (startDate: string): boolean => {
    return new Date(startDate) > new Date();
  };

  const isEventOngoing = (startDate: string, endDate: string): boolean => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    return now >= start && now <= end;
  };

  const getEventStatus = (startDate: string, endDate: string) => {
    if (isEventOngoing(startDate, endDate)) {
      return { text: "A Decorrer", color: "bg-green-500" };
    } else if (isEventUpcoming(startDate)) {
      return { text: "Próximo", color: "bg-blue-500" };
    } else {
      return { text: "Encerrado", color: "bg-gray-500" };
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-6 h-6 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Próximos Eventos</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Eventos Imperdíveis
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Carregando eventos disponíveis...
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

  if (events.length === 0) {
    return (
      <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">Nenhum evento disponível no momento</h3>
          <p className="text-gray-500 mt-2">Volte mais tarde para ver nossos eventos</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-6 h-6 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Eventos</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Não Perca os Próximos Eventos
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
                Participe dos melhores eventos da sua região
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Setas de navegação */}
            {events.length > itemsPerPage && (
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
            <Link href="https://backend-eventos.unitec.academy">
              <Button variant="outline" className="hidden text-midnight sm:flex">
                Ver todos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Grid de eventos com animação de slide */}
        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {currentEvents.map((event, index) => {
              const lowestPrice = getLowestTicketPrice(event.tickets);
              const status = getEventStatus(event.startDate, event.endDate);
              const imageUrl = event.img || null;

              return (
                <motion.div
                  key={event.id}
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
                        alt={event.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                        <Calendar size={48} className="text-white/60" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    
                    {/* Status do evento */}
                    <div className={`absolute top-3 right-3 ${status.color} text-white px-2 py-1 rounded-lg text-xs font-semibold`}>
                      {status.text}
                    </div>
                    
                    {/* Categoria */}
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
                      {event.category.name}
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {event.title}
                    </h3>

                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                      {event.description || "Evento imperdível para você"}
                    </p>

                    {/* Informações do evento */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar size={14} className="flex-shrink-0" />
                        <span className="truncate">
                          {formatEventDate(event.startDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin size={14} className="flex-shrink-0" />
                        <span className="truncate">
                          {event.location}, {event.province}
                        </span>
                      </div>
                      {event.tickets.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Ticket size={14} className="flex-shrink-0" />
                          <span>
                            {event.tickets.length} tipo(s) de ingresso
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        {lowestPrice > 0 ? (
                          <>
                            <span className="text-2xl font-bold text-midnight">
                              {formatPrice(lowestPrice)}MT
                            </span>
                            <span className="text-xs text-gray-500 ml-1">
                              a partir de
                            </span>
                          </>
                        ) : (
                          <span className="text-2xl font-bold text-green-600">
                            Grátis
                          </span>
                        )}
                      </div>
                      <Link href={`https://backend-eventos.unitec.academy/events/${event.id}`}>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                          disabled={status.text === "Encerrado"}
                        >
                          {status.text === "Encerrado" ? "Encerrado" : "Ver evento"}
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
        {events.length > itemsPerPage && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx * itemsPerPage)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / itemsPerPage) === idx
                    ? "w-8 bg-purple-600"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Ir para página ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Botão mobile */}
        <div className="text-center mt-8 sm:hidden">
          <Link href="https://backend-eventos.unitec.academy">
            <Button variant="outline">
              Ver todos os eventos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}