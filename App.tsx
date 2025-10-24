
import React from 'react';
import { RegistrationForm } from './components/RegistrationForm';
import { LabyrinthIcon } from './components/icons/LabyrinthIcon';
import { CalendarIcon } from './components/icons/CalendarIcon';
import { ClockIcon } from './components/icons/ClockIcon';

const App: React.FC = () => {
  const eventDates = [
    { day: '05', month: 'Novembro' },
    { day: '19', month: 'Novembro' },
    { day: '10', month: 'Dezembro' },
  ];

  return (
    <div className="relative min-h-screen w-full bg-brand-areia flex flex-col items-center p-4 sm:p-6 lg:p-8 overflow-x-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/4 text-brand-goiaba opacity-10">
        <LabyrinthIcon className="w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px]" />
      </div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/4 text-brand-goiaba opacity-10">
        <LabyrinthIcon className="w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px]" />
      </div>

      <main className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Header */}
        <header className="flex flex-col items-center mb-10">
          <LabyrinthIcon className="w-20 h-20 text-brand-laranja" />
          <h1 className="font-slab text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            <span className="text-brand-goiaba">LAB</span>
            <span className="text-brand-laranja">IRINTAR</span>
          </h1>
        </header>

        {/* Event Info */}
        <section className="w-full mb-12">
          <h2 className="font-signature text-6xl sm:text-7xl text-brand-goiaba mb-4">Confraria</h2>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-brand-chocolate leading-relaxed">
            Encontros para nutrir conexões, celebrar saberes e fortalecer a rede de educadores.
          </p>
        </section>

        {/* Event Details */}
        <section className="w-full bg-white/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 sm:p-8 mb-12 border border-white">
          <h3 className="font-slab text-2xl sm:text-3xl font-bold text-brand-chocolate mb-6">Datas e Horários</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="flex items-center gap-4">
              <CalendarIcon className="w-8 h-8 text-brand-goiaba" />
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                {eventDates.map((date, index) => (
                  <span key={index} className="font-sans font-bold text-md text-brand-chocolate bg-brand-creme px-3 py-1 rounded-full">
                    {date.day} de {date.month}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden md:block w-px h-10 bg-brand-creme"></div>
            <div className="flex items-center gap-4">
              <ClockIcon className="w-8 h-8 text-brand-goiaba" />
              <span className="font-sans font-bold text-md text-brand-chocolate bg-brand-creme px-3 py-1 rounded-full">
                Quartas, 19h às 21h
              </span>
            </div>
          </div>
        </section>
        
        {/* Registration */}
        <section className="w-full max-w-lg">
          <RegistrationForm />
        </section>

        {/* Footer */}
        <footer className="mt-16 text-brand-chocolate/70 text-sm">
          <p>&copy; {new Date().getFullYear()} LABIRINTAR. Todos os direitos reservados.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;