const PRODUCTOS_APX = [
  // --- LAPTOPS (1-10) ---
  { id: 1, title: "Acer Nitro V15 - RTX 4050", price: 3450, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 2, title: "MacBook Air M2 Silver", price: 4200, image: "https://images.unsplash.com/photo-1517336714460-d1508382820b?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 3, title: "Asus ROG Strix G16", price: 5100, image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 4, title: "Razer Blade 15 Quartz", price: 6500, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 5, title: "HP Victus 16 - Ryzen 7", price: 3100, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 6, title: "Lenovo Legion Slim 5", price: 4800, image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 7, title: "Dell XPS 13 Plus", price: 5900, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 8, title: "MSI Katana 15 B13V", price: 3950, image: "https://images.unsplash.com/photo-1595327656903-2f54e37ce09b?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 9, title: "MacBook Pro M3 Max", price: 12500, image: "https://images.unsplash.com/photo-1514834749581-744563071813?auto=format&fit=crop&q=80&w=800", category: "Laptops" },
  { id: 10, title: "Microsoft Surface Laptop 5", price: 4100, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800", category: "Laptops" },

  // --- AUDIO (11-20) ---
  { id: 11, title: "Sony WH-1000XM5 Black", price: 1200, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 12, title: "AirPods Pro (2nd Gen)", price: 950, image: "https://images.unsplash.com/photo-1588423770119-48286a075306?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 13, title: "Beats Studio Pro Wireless", price: 1100, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 14, title: "Bose QuietComfort Ultra", price: 1350, image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 15, title: "JBL Quantum 810 Gaming", price: 750, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 16, title: "SteelSeries Arctis Nova 7", price: 820, image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 17, title: "Micrófono Shure SM7B", price: 1650, image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 18, title: "HyperX QuadCast S", price: 580, image: "https://images.unsplash.com/photo-1590602846989-e99120619058?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 19, title: "Sennheiser HD 660S2", price: 1900, image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&q=80&w=800", category: "Audio" },
  { id: 20, title: "Logitech G733 K/DA", price: 540, image: "https://images.unsplash.com/photo-1612198187573-a472bc537f61?auto=format&fit=crop&q=80&w=800", category: "Audio" },

  // --- MONITORES (21-30) ---
  { id: 21, title: "Samsung Odyssey G7 32\"", price: 2100, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 22, title: "Monitor Curvo Alienware", price: 2800, image: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 23, title: "LG UltraGear 27\" QHD", price: 1450, image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 24, title: "BenQ PD3220U DesignVue", price: 4200, image: "https://images.unsplash.com/photo-1542744095-2ad4870f79fc?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 25, title: "ASUS ProArt 4K", price: 2900, image: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 26, title: "Gigabyte M27Q Gaming", price: 1250, image: "https://images.unsplash.com/photo-1593640495253-23196b27a05f?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 27, title: "Monitor MSI Optix 34\"", price: 1950, image: "https://images.unsplash.com/photo-1545524674-c200239611b8?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 28, title: "Huawei MateView 28\"", price: 2200, image: "https://images.unsplash.com/photo-1616440963194-e8779951f28b?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 29, title: "ViewSonic Elite XG270", price: 1580, image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&q=80&w=800", category: "Monitores" },
  { id: 30, title: "Acer Predator X34", price: 3400, image: "https://images.unsplash.com/photo-1527219525722-f9767a7f2884?auto=format&fit=crop&q=80&w=800", category: "Monitores" },

  // --- HARDWARE (31-40) ---
  { id: 31, title: "NVIDIA RTX 4070 Ti Super", price: 3800, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 32, title: "Intel Core i9-14900K", price: 2450, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 33, title: "AMD Ryzen 9 7950X", price: 2200, image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 34, title: "RAM Corsair Dominator 64GB", price: 1100, image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 35, title: "SSD Samsung 990 Pro 2TB", price: 780, image: "https://images.unsplash.com/photo-1597872259840-2b5d7e48d34d?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 36, title: "Motherboard ASUS ROG Z790", price: 1850, image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 37, title: "Fuente EVGA 1000W Gold", price: 620, image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 38, title: "Enfriamiento NZXT Kraken Elite", price: 980, image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 39, title: "Case Corsair 5000D Airflow", price: 590, image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 40, title: "RTX 4090 ROG Strix", price: 9200, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800", category: "Hardware" },

  // --- PERIFÉRICOS & OTROS (41-50) ---
  { id: 41, title: "Teclado Mecánico RGB Pro", price: 450, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 42, title: "Mouse Logitech G Pro X", price: 320, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 43, title: "Stream Deck MK.2 White", price: 560, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 44, title: "Cámara Sony ZV-E10", price: 3100, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 45, title: "Silla Secretlab Titan Evo", price: 1800, image: "https://images.unsplash.com/photo-1598550476439-6847785fce6c?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 46, title: "Cámara Web Razer Kiyo Pro", price: 490, image: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 47, title: "Escritorio Elevable Pro", price: 1400, image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 48, title: "Luz Elgato Key Light", price: 720, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 49, title: "Control Xbox Elite Series 2", price: 680, image: "https://images.unsplash.com/photo-1605906302474-f60df4946962?auto=format&fit=crop&q=80&w=800", category: "Hardware" },
  { id: 50, title: "Kit de Luces Nanoleaf", price: 850, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", category: "Hardware" }
];

export default PRODUCTOS_APX;