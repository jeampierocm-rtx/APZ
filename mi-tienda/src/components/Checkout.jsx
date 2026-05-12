import { useState } from 'react';

export function Checkout({ total, alFinalizar, alVolver }) {
  const [datos, setDatos] = useState({ nombre: '', numero: '', fecha: '', cvc: '' });

  const handleInput = (e) => {
    const { name, value } = e.target;
    // Limitamos caracteres para que sea realista
    if (name === 'numero' && value.length > 16) return;
    if (name === 'cvc' && value.length > 3) return;
    setDatos({ ...datos, [name]: value });
  };

  return (
    <div className="max-w-5xl mx-auto mt-4 p-4 animate-in fade-in duration-500">
      <button onClick={alVolver} className="mb-8 text-slate-400 hover:text-blue-600 font-bold flex items-center gap-2 transition-all">
        ← Volver a la tienda
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* LADO IZQUIERDO: La Tarjeta Visual y Formulario */}
        <div className="space-y-8">
          {/* Tarjeta Visual Dinámica */}
          <div className="relative w-full aspect-[1.6/1] bg-gradient-to-br from-slate-800 to-slate-950 rounded-[2rem] p-8 text-white shadow-2xl overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-20 text-6xl font-black italic">VISA</div>
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-10 bg-yellow-400/80 rounded-md shadow-inner"></div> {/* Chip */}
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-[8px] font-bold">NFC</div>
            </div>
            
            <div className="text-2xl tracking-[0.25em] font-mono mb-8 h-8">
              {datos.numero ? datos.numero.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-[8px] uppercase tracking-widest text-slate-400 mb-1">Titular</p>
                <p className="font-bold tracking-tight uppercase truncate w-40">{datos.nombre || 'NOMBRE DEL CLIENTE'}</p>
              </div>
              <div className="text-right">
                <p className="text-[8px] uppercase tracking-widest text-slate-400 mb-1">Vence</p>
                <p className="font-bold tracking-tighter">{datos.fecha || 'MM/AA'}</p>
              </div>
            </div>
          </div>

          {/* Formulario de Entrada */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <input 
                name="nombre"
                onChange={handleInput}
                placeholder="Nombre impreso en tarjeta" 
                className="w-full bg-white border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
            <div className="col-span-2">
              <input 
                name="numero"
                type="number"
                onChange={handleInput}
                placeholder="Número de tarjeta (16 dígitos)" 
                className="w-full bg-white border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
            <input 
              name="fecha"
              onChange={handleInput}
              placeholder="MM/AA" 
              className="bg-white border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
            <input 
              name="cvc"
              type="password"
              onChange={handleInput}
              placeholder="CVC" 
              className="bg-white border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>

        {/* LADO DERECHO: Resumen de Compra */}
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl">
          <h2 className="text-2xl font-black mb-6 tracking-tight">Confirmar Pago</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center text-slate-500 text-sm italic">
              <span>Importe Neto</span>
              <span className="font-bold text-slate-800">S/ {(total * 0.82).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="flex justify-between items-center text-slate-500 text-sm italic">
              <span>Impuestos (IGV)</span>
              <span className="font-bold text-slate-800">S/ {(total * 0.18).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="h-px bg-slate-100 my-4"></div>
            <div className="flex justify-between items-end">
              <span className="font-bold text-slate-400 uppercase text-[10px] mb-1">Total a Debitar</span>
              <span className="text-4xl font-black text-blue-600">S/ {total.toLocaleString()}</span>
            </div>
          </div>

          <button 
            onClick={alFinalizar}
            className="w-full bg-slate-900 hover:bg-blue-600 text-white py-5 rounded-[2rem] font-black text-lg transition-all shadow-xl active:scale-95"
          >
            CONFIRMAR PAGO
          </button>
          
          <div className="mt-8 flex justify-center gap-4 opacity-30 grayscale">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="master" />
          </div>
        </div>
      </div>
    </div>
  );
}