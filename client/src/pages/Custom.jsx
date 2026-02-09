import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Custom = () => {
  const [config, setConfig] = useState({
    width: 50,
    height: 50,
    ups: 1,
    coreSize: "1",
    shape: "rounded",
    color: "#FFFFFF",
    material: "chromo",
  });

  const materialStyles = {
    chromo: { name: "Chromo", finish: "Matte" },
    ChromoAvery: { name: "Chromo Avery", finish: "Glossy" },
    Polyster: { name: "Polyster", finish: "Metallic" },
    PolysterAvery: { name: "Polyster Avery", finish: "High Grade" },
    PolysterMatte: { name: "Polyster Matte", finish: "Matte Finish" },
    DirectThermal: { name: "Direct Thermal", finish: "Thermal" },
  };

  const colorNames = {
    "#FFFFFF": "White", "#FDE047": "Yellow", "#EF4444": "Red",
    "#3B82F6": "Blue", "#22C55E": "Green", "#800080": "Purple",
  };

  // --- ANIMATION VARIANTS ---
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    const numValue = Number(value);
    if (name === 'ups' && (numValue > 10 || numValue < 1)) return;
    if ((name === 'width' || name === 'height') && numValue > 300) return;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  const sendToWhatsApp = () => {
    const phoneNumber = "9978969978";
    const selectedColorName = colorNames[config.color] || config.color;
    const matName = materialStyles[config.material].name;

    const message = `Custom Label Inquiry%0A%0A` +
      `Material: ${matName}%0A` +
      `Size: ${config.width}mm x ${config.height}mm%0A` +
      `Core Size: ${config.coreSize} Inch%0A` +
      `UPS: ${config.ups}%0A` +
      `Shape: ${config.shape}%0A` +
      `Color: ${selectedColorName}%0A%0A` +
      `Requesting quote for the above specification.`;

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, 'blank');
  };

  return (
    <div className="bg-neutral-50 min-h-screen pt-16 md:pt-24 pb-20 px-4 font-gilroy">
      <div className="max-w-[700px] mx-auto">

        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl sm:text-6xl font-black text-neutral-900 uppercase tracking-tighter leading-none ">
            Custom <span className="text-neutral-400">Label</span>
          </h1>
          <p className="text-[10px] font-bold text-blue uppercase tracking-[0.3em] mt-3">Order Specification</p>
        </motion.div>

        {/* --- MAIN FORM CARD --- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="bg-neutral-200 p-6 md:p-10 rounded-[2.5rem] shadow-xl shadow-neutral-200/50 border border-neutral-100 space-y-8"
        >

          {/* Section 1: Dimensions */}
          <motion.div variants={item} className="space-y-5">
            <h4 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-l-4 border-blue pl-4">1. Dimensions</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['width', 'height', 'ups'].map((field) => (
                <div key={field} className="space-y-1.5">
                  <p className="text-[10px] font-black text-neutral-400 uppercase">{field === 'ups' ? 'UPS (Col)' : `${field} (mm)`}</p>
                  <input
                    type="number"
                    name={field}
                    value={config[field]}
                    onChange={handleInput}
                    className="w-full bg-neutral-50 border border-neutral-200 p-3.5 rounded-xl font-bold text-md text-neutral-800 outline-none focus:bg-white focus:border-blue transition-all"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 2: Core Size */}
          <motion.div variants={item} className="space-y-5">
            <h4 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-l-4 border-blue pl-4">2. Core Size</h4>
            <div className="grid grid-cols-3 gap-3">
              {["1", "2", "3"].map((size) => (
                <motion.button
                  key={size}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setConfig({ ...config, coreSize: size })}
                  className={`py-3.5 rounded-xl text-xs font-black uppercase border transition-all cursor-pointer ${config.coreSize === size ? 'bg-neutral-900 border-neutral-900 text-white shadow-md' : 'bg-neutral-50 border-neutral-100 text-neutral-400 hover:border-neutral-200'}`}
                >
                  {size} Inch
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Section 3: Material */}
          <motion.div variants={item} className="space-y-5">
            <h4 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-l-4 border-blue pl-4">3. Material</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.keys(materialStyles).map((m) => (
                <motion.button
                  key={m}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setConfig({ ...config, material: m })}
                  className={`p-4 rounded-xl text-xs font-black uppercase tracking-wider border cursor-pointer transition-all flex justify-between items-center ${config.material === m ? 'bg-blue border-blue text-white shadow-md shadow-blue/20' : 'bg-neutral-50 border-neutral-100 text-neutral-500 hover:border-neutral-200'}`}
                >
                  <span>{materialStyles[m].name}</span>
                  <span className={`text-[8px] px-2 py-0.5 rounded-full ${config.material === m ? 'bg-white/20' : 'bg-neutral-200 text-neutral-500'}`}>{materialStyles[m].finish}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Section 4: Finishing (Responsive Stack) */}
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-l-4 border-blue pl-4">4. Color</h4>
              <div className="flex flex-wrap gap-3">
                {Object.keys(colorNames).map(c => (
                  <motion.button
                    key={c}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setConfig({ ...config, color: c })}
                    className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-all ${config.color === c ? 'ring-2 ring-blue ring-offset-2 shadow-md' : 'border-white bg-neutral-200'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-l-4 border-blue pl-4">5. Shape</h4>
              <select
                name="shape"
                value={config.shape}
                onChange={handleInput}
                className="w-full bg-neutral-50 border border-neutral-200 p-3.5 rounded-xl font-bold text-xs uppercase outline-none cursor-pointer focus:bg-white transition-all shadow-sm"
              >
                <option value="rounded">Rounded</option>
                <option value="square">Sharp</option>
                <option value="circle">Circular</option>
              </select>
            </div>
          </motion.div>

          {/* Final Action Button */}
          <motion.div variants={item} className="pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={sendToWhatsApp}
              className="w-full py-5 bg-blue text-white rounded-2xl font-black uppercase tracking-[0.3em] text-xs shadow-lg shadow-blue/20 cursor-pointer hover:brightness-105 transition-all"
            >
              Send WhatsApp Request
            </motion.button>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default Custom;