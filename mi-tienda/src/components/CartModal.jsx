export function CartModal({ carrito, setCarrito, total, alPagar, mostrarDetalle, setMostrarDetalle }) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-4 w-full max-w-lg px-6">
      
      {/* Lista Desplegable de Artículos */}
      {mostrarDetalle && (
        <div className="w-full bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-6 shadow-2xl border border-slate-200 animate-in slide-in-from-bottom-10 duration-300">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 ml-2">Tus Artículos</h3>
          <div className="max-h-60 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {carrito.map((p, index) => (
              <div key={index} className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl">
                <img src={p.image} className="w-12 h-12 object-cover rounded-xl" alt={p.title} />
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800 truncate w-40">{p.title}</p>
                  <p className="text-xs font-black text-blue-600">S/ {p.price}</p>
                </div>
                <button 
                  onClick={() => setCarrito(carrito.filter((_, i) => i !== index))}
                  className="text-slate-300 hover:text-red-500 transition-colors p-2"
                > ✕ </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Barra Principal (La que se ve en tu captura image_83019a.png) */}
      <div className="w-full bg-slate-900/95 backdrop-blur-xl text-white px-8 py-5 rounded-[2.5rem] shadow-2xl flex gap-10 items-center border border-white/10">
        <div 
          className="flex flex-col cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setMostrarDetalle(!mostrarDetalle)}
        >
          <span className="text-[10px] uppercase font-bold text-slate-400">
            {mostrarDetalle ? "Cerrar Lista ▲" : `Carrito (${carrito.length}) ▼`}
          </span>
          <span className="text-2xl font-black tracking-tighter">S/ {total.toLocaleString()}</span>
        </div>
        
        <div className="flex gap-3 ml-auto">
          <button onClick={() => setCarrito([])} className="bg-white/10 hover:bg-red-500/20 text-slate-300 px-4 rounded-2xl transition-all font-bold text-xs uppercase">Vaciar</button>
          <button onClick={alPagar} className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-2xl font-black transition-all shadow-lg shadow-blue-500/20">CONTINUAR</button>
        </div>
      </div>
    </div>
  );
}