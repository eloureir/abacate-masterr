'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Clock, ExternalLink, CalendarDays, Trophy } from 'lucide-react';
import EventCard from '@/components/EventCard';
import FeaturedEvent from '@/components/FeaturedEvent';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/v1/evento');
      setEvents(response.data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar eventos. Tente novamente mais tarde.');
      console.error('Erro ao buscar eventos:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  const featuredEvent = events[0];
  const otherEvents = events.slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white relative overflow-hidden">
      {/* Efeitos de iluminação no fundo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Cabeçalho */}
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CalendarDays className="w-10 h-10 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Eventos em Destaque
            </h1>
            <Trophy className="w-10 h-10 text-cyan-400" />
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Descubra os melhores eventos e experiências únicas
          </p>
        </header>

        {/* Evento em destaque */}
        {featuredEvent && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-cyan-300">Evento Principal</h2>
            </div>
            <FeaturedEvent event={featuredEvent} />
          </div>
        )}

        {/* Lista de outros eventos */}
        {otherEvents.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-cyan-300">Próximos Eventos</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* Rodapé */}
        <footer className="mt-16 pt-8 border-t border-cyan-900/30 text-center">
          <p className="text-gray-400">
            Total de {events.length} eventos disponíveis
          </p>
          <button 
            onClick={fetchEvents}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
          >
            Atualizar Lista
          </button>
        </footer>
      </div>
    </div>
  );
}

function ErrorMessage({ message }) {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center">
      <div className="bg-navy-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-red-500/20">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-red-500 rounded-full"></div>
          </div>
          <h3 className="text-xl font-bold text-red-400 mb-2">Erro</h3>
          <p className="text-gray-300">{message}</p>
        </div>
      </div>
    </div>
  );
}