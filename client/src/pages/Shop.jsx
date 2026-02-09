import React, { useContext, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/content/ProductCard';
import { ShopContext } from '../context/Shopcontext';

// --- CONFIG & HELPERS ---
const colorMap = {
  black: "#000000", white: "#FFFFFF", red: "#EF4444", 
  blue: "#3B82F6", green: "#22C55E", gold: "#D4AF37", 
  silver: "#C0C0C0", yellow: "#FDE047", gray: "#9CA3AF"
};

const clean = (str) => String(str || "").toLowerCase().trim().replace(/\s+/g, ' ');

// --- STABLE FILTER CONTENT (Defined outside to prevent focus loss) ---
const FilterContent = ({ 
  search, setSearch, 
  dynamicFilters, 
  selectedFilters, setSelectedFilters, 
  setShowFilters 
}) => {
  
  const toggleFilter = (key, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [key]: prev[key] === value ? "" : value
    }));
  };

  return (
    <div className="space-y-12 pb-10">
      {/* 1. Master Search */}
      <div className="space-y-5">
        <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Search</h4>
        <input 
          type="text"
          placeholder="Search catalog..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 rounded-xl text-xs font-medium outline-none focus:border-blue transition-all"
        />
      </div>

      {/* 2. Main Categories */}
      <div className="space-y-5">
        <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Collections</h4>
        <div className="flex flex-col gap-3">
          {['Label', 'Ribbon', 'Printer', 'Printer-Part'].map((cat) => (
            <button
              key={cat}
              onClick={() => toggleFilter('category', cat)}
              className={`text-left cursor-pointer text-xs font-bold uppercase tracking-widest transition-all ${clean(selectedFilters.category) === clean(cat) ? 'text-blue translate-x-2' : 'text-neutral-400 hover:text-neutral-900'}`}
            >
              {cat}s
            </button>
          ))}
        </div>
      </div>

      {/* 3. Brands (Printers) */}
      {dynamicFilters.brands.length > 0 && (
        <div className="space-y-5">
          <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Brand</h4>
          <div className="flex flex-col gap-3">
            {dynamicFilters.brands.map((b) => (
              <label key={b} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter('brand', b)}>
                <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${clean(selectedFilters.brand) === clean(b) ? 'bg-blue border-blue' : 'border-neutral-300'}`}>
                  {clean(selectedFilters.brand) === clean(b) && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${clean(selectedFilters.brand) === clean(b) ? 'text-blue' : 'text-neutral-500'}`}>{b}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 4. Materials & Grades (Label/Ribbon) */}
      {(dynamicFilters.papers.length > 0 || dynamicFilters.grades.length > 0) && (
        <div className="space-y-5">
          <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Type / Grade</h4>
          <div className="flex flex-col gap-3">
            {[...dynamicFilters.papers, ...dynamicFilters.grades].map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter('material', item)}>
                <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${clean(selectedFilters.material) === clean(item) ? 'bg-blue border-blue' : 'border-neutral-300'}`}>
                  {clean(selectedFilters.material) === clean(item) && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${clean(selectedFilters.material) === clean(item) ? 'text-blue' : 'text-neutral-500'}`}>{item}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 5. Resolutions & Memory */}
      {(dynamicFilters.resolutions.length > 0 || dynamicFilters.memory.length > 0) && (
        <div className="space-y-5">
          <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Specs</h4>
          <div className="grid grid-cols-1 gap-2">
            {[...dynamicFilters.resolutions, ...dynamicFilters.memory].map((spec) => (
              <button key={spec} onClick={() => toggleFilter('spec', spec)}
                className={`px-4 py-3 text-left text-[11px] font-black border cursor-pointer rounded-xl transition-all ${clean(selectedFilters.spec) === clean(spec) ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-100 text-neutral-600'}`}>
                {spec}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 6. Dimensions (Combined Size) */}
      {dynamicFilters.sizes.length > 0 && (
        <div className="space-y-5">
          <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Dimensions</h4>
          <div className="grid grid-cols-1 gap-2">
            {dynamicFilters.sizes.map((s) => (
              <button key={s} onClick={() => toggleFilter('size', s)}
                className={`px-4 py-3 text-left text-[11px] font-black border cursor-pointer rounded-xl transition-all ${clean(selectedFilters.size) === clean(s) ? 'bg-neutral-900 border-neutral-900 text-white shadow-lg' : 'bg-white border-neutral-100 text-neutral-600'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 7. Color Shades */}
      {dynamicFilters.colors.length > 0 && (
        <div className="space-y-5">
          <h4 className="text-[13px] font-black text-neutral-900 uppercase tracking-[0.3em]">Shade</h4>
          <div className="flex flex-wrap gap-4 py-1 px-1">
            {dynamicFilters.colors.map((c) => (
              <button
                key={c}
                onClick={() => toggleFilter('color', c)}
                className={`relative w-8 h-8 rounded-full border cursor-pointer border-neutral-200 transition-all duration-300 ${clean(selectedFilters.color) === clean(c) ? 'scale-110 ring-2 ring-blue ring-offset-2' : 'hover:scale-110'}`}
                style={{ backgroundColor: colorMap[clean(c)] || '#D1D5DB' }}
                title={c}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Shop = () => {
  const { products, backendUrl } = useContext(ShopContext);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortOrder, setSortOrder] = useState("relevant");
  const [selectedFilters, setSelectedFilters] = useState({
    category: "",
    brand: "",
    material: "", // Combines Paper & RibbonGrade
    spec: "",     // Combines Resolution & Memory
    size: "",     // Combines LabelSize & RibbonSize
    color: ""     // Combines LabelColor & RibbonColor
  });

  // --- DYNAMIC FILTER GENERATION (Across All Products) ---
  const dynamicFilters = useMemo(() => {
    const getUnique = (key) => [...new Set(products?.map(item => item[key]?.trim()).filter(Boolean))];
    return {
      brands: getUnique('brand'),
      papers: getUnique('paper'),
      grades: getUnique('ribbonGrade'),
      resolutions: getUnique('resolution'),
      memory: getUnique('memory'),
      colors: [...new Set([...getUnique('labelColor'), ...getUnique('ribbonColor')])],
      sizes: [...new Set([...getUnique('labelSize'), ...getUnique('ribbonSize')])]
    };
  }, [products]);

  // --- MASTER FILTER LOGIC ---
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedFilters.category ? clean(item.category) === clean(selectedFilters.category) : true;
      const matchesBrand = selectedFilters.brand ? clean(item.brand) === clean(selectedFilters.brand) : true;
      
      const itemMat = item.paper || item.ribbonGrade;
      const matchesMat = selectedFilters.material ? clean(itemMat) === clean(selectedFilters.material) : true;

      const itemSpec = item.resolution || item.memory;
      const matchesSpec = selectedFilters.spec ? clean(itemSpec) === clean(selectedFilters.spec) : true;

      const itemSize = item.labelSize || item.ribbonSize;
      const matchesSize = selectedFilters.size ? clean(itemSize) === clean(selectedFilters.size) : true;

      const itemColor = item.labelColor || item.ribbonColor;
      const matchesColor = selectedFilters.color ? clean(itemColor) === clean(selectedFilters.color) : true;

      return matchesSearch && matchesCat && matchesBrand && matchesMat && matchesSpec && matchesSize && matchesColor;
    }).sort((a, b) => {
      if (sortOrder === "low-high") return Number(a.price) - Number(b.price);
      if (sortOrder === "high-low") return Number(b.price) - Number(a.price);
      return 0;
    });
  }, [products, search, selectedFilters, sortOrder]);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-4 sm:px-10">
      <div className="max-w-[1600px] mx-auto">

        {/* --- HEADER --- */}
        <div className="mb-12 border-b border-neutral-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl font-black text-neutral-900 uppercase tracking-tighter italic">
              All <span className="text-neutral-400">Products</span>
            </h1>
          </div>

          <select onChange={(e) => setSortOrder(e.target.value)} className="bg-neutral-50 border border-neutral-200 px-5 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest outline-none cursor-pointer w-full md:w-auto">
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
                  dynamicFilters={dynamicFilters}
                  selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters}
                  setShowFilters={setShowFilters}
                />
             </div>
          </aside>

          <div className="lg:hidden fixed top-20 left-27 -translate-x-1/2 z-30">
            <button onClick={() => setShowFilters(true)} className="bg-neutral-900 text-white px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl flex items-center gap-3 border border-white/10 active:scale-95 transition-transform">
                Filter Stock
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
                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em]">Inventory Mismatch</p>
                <button onClick={() => { setSelectedFilters({category:"", brand:"", material:"", spec:"", size:"", color:""}); setSearch(""); }} className="mt-4 text-blue font-black text-[11px] uppercase border-b-2 border-blue pb-1">Reset Filters</button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* --- MOBILE DRAWER --- */}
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
                  dynamicFilters={dynamicFilters}
                  selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters}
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

export default Shop;