import React, { useContext, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/content/ProductCard';
import { ShopContext } from '../context/Shopcontext';

// --- THE FIX: Standardizes strings for perfect matching ---
const clean = (str) => String(str || "").toLowerCase().trim().replace(/\s+/g, ' ');

// --- STABLE FILTER CONTENT (Outside to fix focus bug) ---
const FilterContent = ({ 
  search, setSearch, 
  currentCategory, navigate, 
  dynamicFilters, 
  selectedBrand, setSelectedBrand, 
  selectedResolution, setSelectedResolution, 
  selectedMemory, setSelectedMemory, 
  setShowFilters 
}) => (
  <div className="space-y-12">
    {/* 1. Search Bar */}
    <div className="space-y-5">
      <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Search</h4>
      <input 
        type="text"
        placeholder="Search printers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 rounded-xl text-xs font-medium outline-none focus:border-blue transition-all"
      />
    </div>

    {/* 2. Collections */}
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

    {/* 3. Brand Filter (using 'brand') */}
    {dynamicFilters.brands.length > 0 && (
      <div className="space-y-5">
        <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Brand</h4>
        <div className="flex flex-col gap-3">
          {dynamicFilters.brands.map((b) => (
            <label key={b} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${clean(selectedBrand) === clean(b) ? 'bg-blue border-blue' : 'border-neutral-300 group-hover:border-neutral-400'}`}>
                {clean(selectedBrand) === clean(b) && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
              </div>
              <input type="checkbox" className="hidden" checked={clean(selectedBrand) === clean(b)} onChange={() => setSelectedBrand(selectedBrand === b ? "" : b)} />
              <span className={`text-[11px] font-bold uppercase tracking-wider ${clean(selectedBrand) === clean(b) ? 'text-blue' : 'text-neutral-500'}`}>{b}</span>
            </label>
          ))}
        </div>
      </div>
    )}

    {/* 4. Resolution Filter (using 'resolution') */}
    {dynamicFilters.resolutions.length > 0 && (
      <div className="space-y-5">
        <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Resolution</h4>
        <div className="grid grid-cols-1 gap-2">
          {dynamicFilters.resolutions.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedResolution(selectedResolution === r ? "" : r)}
              className={`px-4 py-3 text-left text-[11px] font-black border cursor-pointer rounded-xl transition-all ${clean(selectedResolution) === clean(r) ? 'bg-neutral-900 border-neutral-900 text-white shadow-lg' : 'bg-white border-neutral-100 text-neutral-600 hover:border-neutral-900'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    )}

    {/* 5. Memory Filter (using 'memory') */}
    {dynamicFilters.memory.length > 0 && (
      <div className="space-y-5">
        <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Memory</h4>
        <div className="grid grid-cols-1 gap-2">
          {dynamicFilters.memory.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMemory(selectedMemory === m ? "" : m)}
              className={`px-4 py-3 text-left text-[11px] font-black border cursor-pointer rounded-xl transition-all ${clean(selectedMemory) === clean(m) ? 'bg-neutral-900 border-neutral-900 text-white shadow-lg' : 'bg-white border-neutral-100 text-neutral-600 hover:border-neutral-900'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
);

const Printer = () => {
  const { products, backendUrl } = useContext(ShopContext);
  const { category } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedResolution, setSelectedResolution] = useState("");
  const [selectedMemory, setSelectedMemory] = useState("");
  const [sortOrder, setSortOrder] = useState("relevant");
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = category || "printer";

  const categoryProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(item => clean(item.category) === clean(currentCategory));
  }, [products, currentCategory]);

  const dynamicFilters = useMemo(() => {
    const getUnique = (arr, key) => {
      const uniqueMap = {};
      arr.forEach(item => {
        const val = item[key]?.trim();
        if (val) {
          const k = val.toLowerCase();
          if (!uniqueMap[k]) uniqueMap[k] = val; 
        }
      });
      return Object.values(uniqueMap);
    };
    return {
      brands: getUnique(categoryProducts, 'brand'),
      resolutions: getUnique(categoryProducts, 'resolution'),
      memory: getUnique(categoryProducts, 'memory')
    };
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesBrand = selectedBrand ? clean(item.brand) === clean(selectedBrand) : true;
      const matchesResolution = selectedResolution ? clean(item.resolution) === clean(selectedResolution) : true;
      const matchesMemory = selectedMemory ? clean(item.memory) === clean(selectedMemory) : true;
      return matchesSearch && matchesBrand && matchesResolution && matchesMemory;
    }).sort((a, b) => {
      if (sortOrder === "low-high") return Number(a.price) - Number(b.price);
      if (sortOrder === "high-low") return Number(b.price) - Number(a.price);
      return 0;
    });
  }, [categoryProducts, selectedBrand, selectedResolution, selectedMemory, sortOrder, search]);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-4 sm:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-12 border-b border-neutral-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl font-black text-neutral-900 uppercase tracking-tighter italic">
              {currentCategory} <span className="text-neutral-400">Shop</span>
            </h1>
          </div>
          <select onChange={(e) => setSortOrder(e.target.value)} className="bg-neutral-50 border border-neutral-200 px-5 py-3 rounded-xl text-[11px] font-black uppercase outline-none cursor-pointer w-full md:w-auto">
            <option value="relevant">SORT BY: DEFAULT</option>
            <option value="low-high">PRICE: LOW TO HIGH</option>
            <option value="high-low">PRICE: HIGH TO LOW</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 relative">
          <aside className="hidden lg:block w-64 flex-shrink-0">
             <div className="sticky top-32 max-h-[calc(100vh-160px)] overflow-y-auto pr-4 scrollbar-hide">
                <FilterContent 
                  search={search} setSearch={setSearch}
                  currentCategory={currentCategory} navigate={navigate}
                  dynamicFilters={dynamicFilters}
                  selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand}
                  selectedResolution={selectedResolution} setSelectedResolution={setSelectedResolution}
                  selectedMemory={selectedMemory} setSelectedMemory={setSelectedMemory}
                  setShowFilters={setShowFilters}
                />
             </div>
          </aside>

          <div className="lg:hidden fixed top-20 left-27 -translate-x-1/2 z-30">
            <button onClick={() => setShowFilters(true)} className="bg-neutral-900 text-white px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl flex items-center gap-3 border border-white/10 active:scale-95 transition-transform">
                Filter Options
            </button>
          </div>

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
                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em]">No Matching Stock</p>
                <button onClick={() => { setSelectedBrand(""); setSelectedResolution(""); setSelectedMemory(""); setSearch(""); }} className="mt-4 text-blue font-black text-[11px] uppercase border-b-2 border-blue pb-1">Reset All</button>
              </div>
            )}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-x-0 bottom-0 bg-white rounded-t-[3rem] z-50 scrollbar-hide lg:hidden max-h-[90vh] overflow-y-auto p-10 pt-4">
              <div className="w-12 h-1.5 bg-neutral-100 rounded-full mx-auto mb-8" />
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-black uppercase tracking-tighter italic">Filters</h3>
                <button onClick={() => setShowFilters(false)} className="bg-blue text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Apply</button>
              </div>
              <FilterContent 
                  search={search} setSearch={setSearch}
                  currentCategory={currentCategory} navigate={navigate}
                  dynamicFilters={dynamicFilters}
                  selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand}
                  selectedResolution={selectedResolution} setSelectedResolution={setSelectedResolution}
                  selectedMemory={selectedMemory} setSelectedMemory={setSelectedMemory}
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

export default Printer;