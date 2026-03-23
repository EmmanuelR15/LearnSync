import React from "react";

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans bg-[#0f1117] text-[#e8e6e0] selection:bg-[#7F77DD]/30">
      {/* 1. Navbar */}
      <nav className="w-full flex items-center justify-between px-6 py-4 bg-[#0f1117] border-b border-[#1e1e22]">
        <div className="font-semibold text-xl tracking-tight">
          <span className="text-white">Learn</span>
          <span className="text-[#7F77DD]">Sync</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="#" className="text-[#888780] hover:text-[#e8e6e0] transition-colors">Apuntes</a>
          <a href="#" className="text-[#888780] hover:text-[#e8e6e0] transition-colors">Foro</a>
          <a href="#" className="text-[#888780] hover:text-[#e8e6e0] transition-colors">Ranking</a>
          <button className="bg-[#7F77DD] hover:bg-[#534AB7] text-white px-4 py-2 rounded-[8px] transition-colors">
            Ingresar &rarr;
          </button>
        </div>
      </nav>

      {/* 2. Hero section */}
      <main className="flex flex-col items-center text-center pt-[80px] pb-16 px-6 mx-auto max-w-[720px]">
        <div className="bg-[#1e1b3a] text-[#AFA9EC] border border-[#3C3489] rounded-full px-4 py-1.5 text-sm font-medium mb-8">
          LearnSync &mdash; Comunidad estudiantil
        </div>

        <h1 className="text-[48px] font-medium leading-tight mb-4 tracking-[-1px]">
          Estudiemos mejor, <span className="text-[#7F77DD]">juntos</span>
        </h1>

        <p className="text-[#888780] text-[17px] mb-8 leading-relaxed">
          Apuntes de tus compañeros, foro de consultas y una comunidad que te acompaña en toda la carrera.
        </p>

        <div className="flex items-center gap-4">
          <button className="bg-[#7F77DD] hover:bg-[#534AB7] text-white px-6 py-3 rounded-[12px] font-medium transition-colors">
            Explorar apuntes
          </button>
          <button className="bg-transparent hover:bg-white/5 text-white px-6 py-3 rounded-[12px] font-medium transition-colors border border-[#3a3a3e]">
            Ver el foro
          </button>
        </div>
      </main>

      {/* 3. Stats bar */}
      <section className="border-t border-b border-[#1e1e22]">
        <div className="max-w-5xl mx-auto grid grid-cols-4 divide-x divide-[#1e1e22]">
          {/* Stat 1 */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="text-[28px] font-semibold text-white mb-1">0</div>
            <div className="text-[#5F5E5A] text-[13px] font-medium">Apuntes subidos</div>
          </div>
          {/* Stat 2 */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="text-[28px] font-semibold text-white mb-1">0</div>
            <div className="text-[#5F5E5A] text-[13px] font-medium">Estudiantes activos</div>
          </div>
          {/* Stat 3 */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="text-[28px] font-semibold text-white mb-1">0</div>
            <div className="text-[#5F5E5A] text-[13px] font-medium">Materias cubiertas</div>
          </div>
          {/* Stat 4 */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="text-[28px] font-semibold text-white mb-1">0</div>
            <div className="text-[#5F5E5A] text-[13px] font-medium">Hilos en el foro</div>
          </div>
        </div>
      </section>

      {/* 4. Features section */}
      <section className="max-w-5xl mx-auto py-20 px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-medium text-white mb-3">Todo lo que necesitás en un solo lugar</h2>
          <p className="text-[#888780] text-lg">Pensado para estudiantes de la FRRE, por estudiantes de la FRRE</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Card 1 */}
          <div className="bg-[#13141a] border border-[#1e1e22] rounded-[12px] p-6">
            <div className="bg-[#1e1b3a] w-12 h-12 rounded-[8px] flex items-center justify-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7F77DD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Apuntes compartidos</h3>
            <p className="text-[#888780] text-sm leading-relaxed">
              Subí y descargá resúmenes organizados por carrera y materia. Encontrá lo que necesitás en segundos.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#13141a] border border-[#1e1e22] rounded-[12px] p-6">
            <div className="bg-[#0f2a1e] w-12 h-12 rounded-[8px] flex items-center justify-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Foro comunitario</h3>
            <p className="text-[#888780] text-sm leading-relaxed">
              Dudas, consejos y motivación. Conectate con estudiantes de tu carrera y encontrá respuestas reales.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#13141a] border border-[#1e1e22] rounded-[12px] p-6">
            <div className="bg-[#2a1e0a] w-12 h-12 rounded-[8px] flex items-center justify-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF9F27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Sistema de XP</h3>
            <p className="text-[#888780] text-sm leading-relaxed">
              Ganás puntos por cada aporte. Subí de nivel, desbloqueá logros y aparecé en el ranking de tu carrera.
            </p>
          </div>
        </div>
      </section>

      {/* 5. XP Section */}
      <section className="bg-[#13141a] border-t border-b border-[#1e1e22] py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-medium text-white mb-3">Ganá XP por cada cosa que hacés</h2>
          <p className="text-[#888780] text-lg mb-10">Cada acción suma puntos y te acerca al top de tu carrera</p>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: '📄', name: 'Subir apunte', xp: '+50 XP' },
              { icon: '👍', name: 'Recibir voto', xp: '+10 XP' },
              { icon: '💬', name: 'Responder en foro', xp: '+15 XP' },
              { icon: '🏆', name: 'Respuesta destacada', xp: '+30 XP' },
              { icon: '🎓', name: 'Primer apunte', xp: '+100 XP' },
            ].map((badge, i) => (
              <div key={i} className="bg-[#0f1117] border border-[#1e1e22] rounded-[10px] px-5 py-3.5 flex items-center gap-3">
                <span className="text-lg leading-none">{badge.icon}</span>
                <span className="text-[#e8e6e0] text-[12px] font-medium leading-none">{badge.name}</span>
                <span className="text-[#5F5E5A] text-[11px] font-medium leading-none ml-1">{badge.xp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA final */}
      <section className="py-[70px] px-6 text-center">
        <h2 className="text-3xl font-medium text-white mb-3">¿Estás en la FRRE? Este es tu lugar.</h2>
        <p className="text-[#888780] text-lg mb-8">Unite a la comunidad y empezá a compartir desde hoy.</p>
        <button className="bg-[#7F77DD] hover:bg-[#534AB7] text-white px-[36px] py-[14px] rounded-[12px] text-[16px] font-medium transition-colors">
          Crear cuenta gratis
        </button>
      </section>

      {/* 7. Footer */}
      <footer className="border-t border-[#1e1e22] py-8 px-6 text-sm font-medium">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[#444441]">
            LearnSync &mdash; All Rights Reserved &middot; 2025
          </div>
          <div className="text-[#444441]">
            Hecho por <span className="text-[#888780]">Emmanuel Ruiz</span> para estudiantes de la <span className="text-[#7F77DD]"> UTN FRRE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
