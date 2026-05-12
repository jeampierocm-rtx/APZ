import { Search } from 'lucide-react'; // Asegúrate de tener lucide-react instalado

export function Navbar({ filtro, setFiltro, setBusqueda, vistaActual, volverATienda }) {
  const categorias = ["Todos", "Laptops", "Audio", "Monitores", "Hardware"];

  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur-md border-b border-purple-500/30 shadow-[0_4px_20px_rgba(168,85,247,0.15)]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        
        {/* LOGO APX - Morado Neón */}
        <div 
          onClick={volverATienda}
          className="text-3xl font-black italic tracking-tighter cursor-pointer text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] hover:scale-105 transition-transform"
        >
          APX
        </div>

        {/* CATEGORÍAS - Inspirado en image_81ab9d.png */}
        <div className="hidden md:flex items-center gap-2 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFiltro(cat);
                volverATienda();
              }}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition-all duration-300 ${
                filtro === cat
                  ? "bg-lime-500 text-black shadow-[0_0_15px_rgba(132,204,22,0.5)]"
                  : "text-slate-400 hover:text-purple-400 hover:bg-purple-500/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* BUSCADOR Y LEYENDA */}
        <div className="flex items-center gap-6 flex-1 max-w-md">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500 group-focus-within:text-lime-500 transition-colors" />
            <input 
              type="text"
              placeholder="Buscar hardware..."
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 pl-11 pr-4 py-2.5 rounded-xl outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500/30 transition-all font-mono text-sm"
            />
          </div>
          
          <span className="hidden lg:block text-[10px] font-black uppercase tracking-[0.3em] text-purple-400/60 whitespace-nowrap">
            Explora el Catálogo
          </span>
        </div>

      </div>
    </nav>
  );
}