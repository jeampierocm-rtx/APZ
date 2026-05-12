import { useState, useEffect, useRef } from 'react';
// Eliminamos el import estático: import PRODUCTOS_APX from './data/productos';
import { CartModal } from './components/CartModal';
import { Navbar } from './components/Navbar';
import { Checkout } from './components/Checkout'; 
import { Hero } from './components/Hero'; 
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

function ImagenConFallback({ src, alt }) {
  const [error, setError] = useState(false);
  const fallbackSrc = "https://placehold.co/400x500/0f172a/84cc16?text=Tech+Gear";
  return (
    <img 
      src={error ? fallbackSrc : src} 
      alt={alt} 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
      onError={() => setError(true)} 
    />
  );
}

function App() {
  const productosRef = useRef(null);
  
  // --- NUEVOS ESTADOS PARA MYSQL ---
  const [productosBD, setProductosBD] = useState([]); 
  const [cargando, setCargando] = useState(true);

  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('carrito_apx');
    return guardado ? JSON.parse(guardado) : [];
  });
  
  const [filtro, setFiltro] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("default");
  const [vistaActual, setVistaActual] = useState("tienda");
  const [mostrarDetalle, setMostrarDetalle] = useState(false);

  // --- EFECTO PARA TRAER DATOS DE TU API ---
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/productos');
        const data = await res.json();
        setProductosBD(data);
      } catch (error) {
        console.error("Error en la conexión neón:", error);
        toast.error("Error al conectar con la Base de Datos");
      } finally {
        setCargando(false);
      }
    };
    obtenerProductos();
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito_apx', JSON.stringify(carrito));
  }, [carrito]);

  // Usamos price_sale que viene de tu MySQL
  const total = carrito.reduce((acc, p) => acc + Number(p.price_sale), 0);
  
  // Procesamos los productos que vienen de la BD
  const productosProcesados = productosBD
    .filter(p => 
      (filtro === "Todos" || p.category === filtro) &&
      p.title.toLowerCase().includes(busqueda.toLowerCase())
    )
    .sort((a, b) => {
      if (orden === "menor") return a.price_sale - b.price_sale;
      if (orden === "mayor") return b.price_sale - a.price_sale;
      return 0;
    });

  const agregarAlCarrito = (p) => {
    setCarrito([...carrito, p]);
    toast.success(`${p.title} añadido`, {
      style: { 
        background: '#020617', 
        color: '#bef264', 
        border: '2px solid #84cc16',
        boxShadow: '0 0 20px rgba(132, 204, 22, 0.4)' 
      },
    });
  };

  const scrollToProductos = () => productosRef.current?.scrollIntoView({ behavior: 'smooth' });
  const irACheckout = () => { setMostrarDetalle(false); setVistaActual("checkout"); };
  const volverATienda = () => setVistaActual("tienda");
  
  const finalizarCompra = () => {
    toast.success("¡Sistemas Actualizados!", { icon: '🔋' });
    setCarrito([]);
    setVistaActual("tienda");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 pb-32 font-sans selection:bg-lime-500/40">
      <Toaster position="bottom-right" />
      
      <Navbar 
        filtro={filtro} 
        setFiltro={setFiltro} 
        setBusqueda={setBusqueda} 
        vistaActual={vistaActual} 
        volverATienda={volverATienda} 
      />

      <main className="max-w-7xl mx-auto mt-12">
        <AnimatePresence mode="wait">
          {vistaActual === "tienda" ? (
            <motion.div key="tienda" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}> 
              <Hero onScroll={scrollToProductos} />

              {/* Indicador de Carga Neón */}
              {cargando ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="w-12 h-12 border-4 border-lime-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_#84cc16]"></div>
                  <p className="mt-4 font-mono text-lime-500 animate-pulse">CARGANDO_BASE_DE_DATOS...</p>
                </div>
              ) : (
                <>
                  <div className="px-6 mb-12 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-lime-500 rounded-full animate-ping shadow-[0_0_12px_#84cc16]"></div>
                      <p className="text-lime-500 font-mono text-sm tracking-[0.2em] uppercase">
                        Terminal_Stock: {productosProcesados.length}
                      </p>
                    </div>
                    <select 
                      onChange={(e) => setOrden(e.target.value)}
                      className="bg-slate-900 border border-slate-800 text-lime-400 rounded-lg px-4 py-2 outline-none focus:border-lime-500 focus:shadow-[0_0_10px_rgba(132,204,22,0.2)] transition-all cursor-pointer font-mono"
                    >
                      <option value="default">Relevancia</option>
                      <option value="menor">Precio: -- / ++</option>
                      <option value="mayor">Precio: ++ / --</option>
                    </select>
                  </div>

                  <div ref={productosRef} className="px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {productosProcesados.map((p, index) => (
                      <motion.div 
                        key={p.id} 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index % 4) * 0.1 }}
                        className="group"
                      >
                        <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-900 border-2 border-slate-800 transition-all duration-500 group-hover:border-lime-500 group-hover:shadow-[0_0_40px_rgba(132,204,22,0.25)] group-hover:-translate-y-3">
                          <ImagenConFallback src={p.image_url} alt={p.title} />
                          
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                          
                          <div className="absolute inset-0 flex items-end p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <button 
                              onClick={() => agregarAlCarrito(p)}
                              className="w-full bg-lime-500 hover:bg-lime-400 text-black py-4 rounded-xl font-black uppercase tracking-tighter shadow-[0_0_25px_rgba(132,204,22,0.6)] active:scale-90 transition-all"
                            >
                              DOWNLOAD TO CART
                            </button>
                          </div>
                        </div>
                        <h4 className="font-bold text-slate-100 text-lg mt-4 group-hover:text-lime-400 transition-colors uppercase tracking-tight">{p.title}</h4>
                        <div className="flex justify-between items-center mt-1">
                           <p className="text-2xl font-mono text-lime-500 font-black">S/ {Number(p.price_sale).toLocaleString()}</p>
                           {/* Muestra el stock real si quieres */}
                           <span className="text-[10px] font-mono text-slate-500">STOCK: {p.stock_actual}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div key="checkout" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="px-6">
              <Checkout total={total} alFinalizar={finalizarCompra} alVolver={volverATienda} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {carrito.length > 0 && vistaActual === "tienda" && (
        <CartModal carrito={carrito} setCarrito={setCarrito} total={total} mostrarDetalle={mostrarDetalle} setMostrarDetalle={setMostrarDetalle} alPagar={irACheckout} />
      )}
    </div>
  );
}


export default App;