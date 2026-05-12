export function ProductCard({ producto, alAgregar }) {
  return (
    <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm group">
      <div className="overflow-hidden rounded-[1.5rem] mb-4">
        <img 
          src={producto.image} 
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform" 
          alt={producto.title}
        />
      </div>
      <h4 className="font-bold truncate">{producto.title}</h4>
      <div className="flex justify-between items-center mt-4">
        <span className="font-black text-blue-600">S/ {producto.price}</span>
        <button 
          onClick={() => alAgregar(producto)}
          className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold"
        > + </button>
      </div>
    </div>
  );
}