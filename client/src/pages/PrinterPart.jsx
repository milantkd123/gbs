import React, { useContext, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/content/ProductCard';
import { ShopContext } from '../context/Shopcontext';

const clean = (str) => String(str || "").toLowerCase().trim().replace(/\s+/g, ' ');

// --- STABLE FILTER CONTENT ---
const FilterContent = ({ 
  search, setSearch, 
  currentCategory, navigate, 
  setShowFilters 
}) => (
  <div className="space-y-12">
    {/* 1. Simple Search Bar */}
    <div className="space-y-5">
      <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Search</h4>
      <input 
        type="text"
        placeholder="Search for parts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 rounded-xl text-xs font-medium outline-none focus:border-blue transition-all"
      />
    </div>

    {/* 2. Collections (Category Navigation) */}
    <div className="space-y-5">
      <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Collections</h4>
      <div className="flex flex-col gap-3">
        {['Label', 'Ribbon', 'Printer', 'Printer-Part'].map((cat) => (
          <button
            key={cat}
            onClick={() => { navigate(`/product/${cat.toLowerCase()}`); setShowFilters(false); setSearch(""); }}
            className={`text-left cursor-pointer text-xs font-bold uppercase tracking-widest transition-all ${clean(currentCategory) === clean(cat) ? 'text-blue translate-x-2' : 'text-neutral-400 hover:text-neutral-900'}`}
          >
            {cat}s
          </button>
        ))}
      </div>
    </div>
    
  </div>
);

const PrinterPart = () => {
  const { products, backendUrl } = useContext(ShopContext);
  const { category } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("relevant");
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = category || "printer_part";

  const categoryProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(item => clean(item.category) === clean(currentCategory));
  }, [products, currentCategory]);

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    }).sort((a, b) => {
      if (sortOrder === "low-high") return Number(a.price) - Number(b.price);
      if (sortOrder === "high-low") return Number(b.price) - Number(a.price);
      return 0;
    });
  }, [categoryProducts, sortOrder, search]);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-4 sm:px-10">
      <div className="max-w-[1600px] mx-auto">

        {/* --- HEADER --- */}
        <div className="mb-12 border-b border-neutral-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl font-black text-neutral-900 uppercase tracking-tighter italic">
              printer part <span className="text-neutral-400">Shop</span>
            </h1>
          </div>

          <select 
            onChange={(e) => setSortOrder(e.target.value)} 
            className="bg-neutral-50 border border-neutral-200 px-5 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest outline-none cursor-pointer w-full md:w-auto"
          >
            <option value="relevant">SORT BY: DEFAULT</option>
            <option value="low-high">PRICE: LOW TO HIGH</option>
            <option value="high-low">PRICE: HIGH TO LOW</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 relative">
          
          {/* --- DESKTOP SIDEBAR --- */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
             <div className="sticky top-32 max-h-[calc(100vh-160px)] overflow-y-auto pr-4 scrollbar-hide">
                <FilterContent 
                  search={search} setSearch={setSearch}
                  currentCategory={currentCategory} navigate={navigate}
                  setShowFilters={setShowFilters}
                />
             </div>
          </aside>

          {/* --- MOBILE FILTER BUTTON --- */}
          <div className="lg:hidden fixed top-20 left-27 -translate-x-1/2 z-30">
            <button 
                onClick={() => setShowFilters(true)}
                className="bg-neutral-900 text-white px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl flex items-center gap-3 border border-white/10 active:scale-95 transition-transform"
            >
                Search Options
            </button>
          </div>

          {/* --- PRODUCT GRID --- */}
          <main className="flex-grow">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-12">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((item) => (
                    <motion.div key={item._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <ProductCard id={item._id} name={item.name} price={item.price} labelUsage={item.labelUsage} image={`${backendUrl}/uploads/${item.images[0]}`} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="py-32 text-center rounded-[3rem] border border-neutral-100 bg-neutral-50/20">
                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em]">Part Not Found</p>
                <button onClick={() => setSearch("")} className="mt-4 text-blue font-black text-[11px] uppercase border-b-2 border-blue pb-1">Reset Search</button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* --- MOBILE BOTTOM SHEET --- */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-x-0 bottom-0 bg-white rounded-t-[3rem] z-50 scrollbar-hide lg:hidden max-h-[90vh] overflow-y-auto p-10 pt-4">
              <div className="w-12 h-1.5 bg-neutral-100 rounded-full mx-auto mb-8" />
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-black uppercase tracking-tighter italic">Search</h3>
                <button onClick={() => setShowFilters(false)} className="bg-blue text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Apply</button>
              </div>
              <FilterContent 
                  search={search} setSearch={setSearch}
                  currentCategory={currentCategory} navigate={navigate}
                  setShowFilters={setShowFilters}
              />
              <div className="h-10" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PrinterPart;