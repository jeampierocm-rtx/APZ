export function Hero({ onScroll }) {
  return (
    <header className="relative py-24 mb-16 overflow-hidden rounded-[3rem] bg-slate-900 mx-6 shadow-2xl border border-white/5">
      {/* Efectos de fondo (Luces de neón suaves) */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>
      
      <div className="relative z-10 px-12 md:px-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-blue-500"></span>
          <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs">
            Nueva Colección 2026
          </span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1] max-w-3xl">
          Equipa tu talento con <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
            tecnología de élite
          </span>
        </h2>
        
        <p className="text-slate-400 mt-8 text-lg md:text-xl max-w-xl leading-relaxed">
          Hardware seleccionado para desarrolladores, diseñadores y creadores de contenido que buscan la máxima potencia.
        </p>
        
        <div className="flex flex-wrap gap-6 mt-12">
          {/* BOTÓN 1: Ahora tiene funcionalidad */}
          <button 
            onClick={onScroll}
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            Ver Catálogo
          </button>
          
          {/* BOTÓN 2: Ahora tiene funcionalidad */}
          <button 
            onClick={onScroll}
            className="bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-bold transition-all"
          >
            Ofertas de Mayo
          </button>
        </div>
      </div>

      {/* Decoración abstracta lateral */}
      <div className="absolute right-20 bottom-10 hidden lg:block opacity-20">
        <div className="grid grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-500 rounded-full"></div>
          ))}
        </div>
      </div>
    </header>
  );
}