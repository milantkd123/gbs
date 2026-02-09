import React, { useEffect, useRef, useState } from 'react'

import back from '/assets/svg/back.svg'
import upload from '/assets/svg/upload.svg'
import trush from '/assets/svg/trush.svg'
import edit from '/assets/svg/edit.svg'
import uploads from '/assets/svg/uploads.svg'
import text from '/assets/svg/text.svg'
import axios from 'axios'
import { useToast } from '../../../context/ToastContext.jsx'
import { NavLink, useParams, useNavigate } from 'react-router-dom'
import { delayInSeconds } from 'framer-motion'
import { ShopContext } from '../../../context/ShopContext.jsx'
import { useContext } from 'react'



export const Editproducut = () => {
    const{token,backendUrl}=useContext(ShopContext)
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [category, setCategory] = useState('label')
    const MAX_IMAGES = 6
    const uploadInputRef = useRef(null)
    const replaceInputRef = useRef(null)
    const [images, setImages] = useState([])
    const [replaceIndex, setReplaceIndex] = useState(null)

    // Common Inputs //
    const [loading, setLoading] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [bestseller, setBestseller] = useState(false)
        const [hsn, setHsn] = useState('')
    

    // Label | Ribbon Inputs //
    const [ribbonSize, setRibbonSize] = useState('')
    const [ribbonGrade, setRibbonGrade] = useState('')
    const [ribbonColor, setRibbonColor] = useState('')
    const [labelColor, setLabelColor] = useState('')
    const [printerType, setPrinterType] = useState('')
    const [labelSize, setLabelSize] = useState('')
    const [paper, setPaper] = useState('')
    const [labelperRoll, setLabelperRoll] = useState('')
    const [coreSize, setCoreSize] = useState('')
    const [rollUps, setRollUps] = useState('')
    const [rollWinding, setRollWinding] = useState('')
    const [labelShape, setLabelShape] = useState('')
    const [labelCorner, setLabelCorner] = useState('')
    const [labelUsage, setLabelUsage] = useState('')

    // Printer | Parts  Inputs //
    const [brand, setBrand] = useState('')
    const [resolution, setResolution] = useState('')
    const [weight, setWeight] = useState('')
    const [maxSpeed, setMaxSpeed] = useState('')
    const [maxwidth, setMaxwidth] = useState('')
    const [maxlength, setMaxlength] = useState('')
    const [dimension, setDimension] = useState('')
    const [labelcapacity, setLabelcapacity] = useState('')
    const [ribbon, setRibbon] = useState('')
    const [processor, setProcessor] = useState('')
    const [power, setPower] = useState('')
    const [switches, setSwitches] = useState('')
    const [sensors, setSensors] = useState('')
    const [memory, setMemory] = useState('')
    const [accessories, setAccessories] = useState('')
    const [interfaces, setInterfaces] = useState('')
    const [limitedwarranty, setLimitedwarranty] = useState('')
    const [modelNumber, setModelNumber] = useState('')

    // 1. FETCH DATA (Runs once on mount)
    const fetchProductData = async () => {
        try {
            const response = await axios.post(`${backendUrl}/api/products/single`, { productId: id },{headers: { token }});
            if (response.data.success) {
                const p = response.data.product;

                setName(p.name || '');
                setDescription(p.description || '');
                setPrice(p.price || '');
                setLabelColor(p.labelColor || '');
                setRibbonColor(p.ribbonColor || '');
                setPrinterType(p.printerType || '');
                setCategory(p.category || 'label');
                setBestseller(p.bestseller || false);
                setHsn(p.hsn || '');


                // Labels / Ribbons
                setPaper(p.paper || ''); setCoreSize(p.coreSize || '');
                setRollUps(p.rollUps || ''); setRollWinding(p.rollWinding || '');
                setLabelShape(p.labelShape || ''); setLabelCorner(p.labelCorner || '');
                setLabelUsage(p.labelUsage || ''); setRibbonSize(p.ribbonSize || '');
                setRibbonGrade(p.ribbonGrade || ''); setLabelSize(p.labelSize || '');
                setLabelperRoll(p.labelperRoll || '');

                // Printers / Parts
                setBrand(p.brand || ''); setResolution(p.resolution || '');
                setWeight(p.weight || ''); setMaxSpeed(p.maxspeed || ''); // Sync naming with backend
                setMaxwidth(p.maxwidth || ''); setMaxlength(p.maxlength || '');
                setDimension(p.dimension || ''); setLabelcapacity(p.labelcapacity || '');
                setRibbon(p.ribbon || ''); setProcessor(p.processor || '');
                setPower(p.power || ''); setSwitches(p.switches || '');
                setSensors(p.sensors || ''); setMemory(p.memory || '');
                setAccessories(p.accessories || ''); setInterfaces(p.interfaces || '');
                setLimitedwarranty(p.limitedwarranty || ''); setModelNumber(p.modelNumber || '');

                if (p.images) {
                    setImages(p.images.map(img => ({
                        file: null,
                        preview: `${backendUrl}/uploads/${img}`,
                        isExisting: true,
                        oldFilename: img
                    })));
                }
            }
        } catch (error) {
            showToast("Error loading product", "error");
        }
    }

    useEffect(() => { fetchProductData(); }, [id]);

    // 2. UPDATE LOGIC
    const handleUpdateProduct = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append('id', id);
            formData.append('category', category)
            formData.append('name', name)
            formData.append('description', description)
            formData.append('price', price)
            formData.append('bestseller', bestseller)
            formData.append('hsn', hsn)

            formData.append('ribbonSize', ribbonSize)
            formData.append('ribbonGrade', ribbonGrade)
            formData.append('ribbonColor', ribbonColor)
            formData.append('labelColor', labelColor)
            formData.append('printerType', printerType)
            formData.append('labelSize', labelSize)
            formData.append('paper', paper)
            formData.append('labelperRoll', labelperRoll)
            formData.append('coreSize', coreSize)
            formData.append('rollUps', rollUps)
            formData.append('rollWinding', rollWinding)
            formData.append('labelShape', labelShape)
            formData.append('labelCorner', labelCorner)
            formData.append('labelUsage', labelUsage)

            formData.append('brand', brand)
            formData.append('resolution', resolution)
            formData.append('weight', weight)
            formData.append('maxspeed', maxSpeed)
            formData.append('maxwidth', maxwidth)
            formData.append('maxlength', maxlength)
            formData.append('dimension', dimension)
            formData.append('labelcapacity', labelcapacity)
            formData.append('ribbon', ribbon)
            formData.append('processor', processor)
            formData.append('power', power)
            formData.append('sensors', sensors)
            formData.append('switches', switches)
            formData.append('memory', memory)
            formData.append('accessories', accessories)
            formData.append('interfaces', interfaces)
            formData.append('limitedwarranty', limitedwarranty)
            formData.append('modelNumber', modelNumber)

            // 3. IMAGE LOGIC (Crucial)
            images.forEach((imgObj) => {
                if (imgObj.file) {
                    // This is a NEW file upload
                    formData.append('images', imgObj.file);
                } else if (imgObj.isExisting) {
                    // This is an OLD filename to keep in the database
                    formData.append('existingImages', imgObj.oldFilename);
                }
            });

            const response = await axios.post(`${backendUrl}/api/products/update`, formData,{headers: { token }});
            if (response.data.success) {
                showToast("Updated Successfully", "success");
                navigate('/products');
            }
        } catch (error) {
            showToast(error.message, "error");
        } finally {
            setLoading(false)
        }
    }

    // --- Image Handlers ---
    const handleUploadClick = () => uploadInputRef.current.click();
    const handleUpload = (e) => {
        const files = Array.from(e.target.files);
        setImages((prev) => {
            const remaining = MAX_IMAGES - prev.length;
            const newBatch = files.slice(0, remaining).map(f => ({ file: f, preview: URL.createObjectURL(f) }));
            return [...prev, ...newBatch];
        });
    };
    const handleRemove = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };
    const handleEdit = (index) => { setReplaceIndex(index); replaceInputRef.current.click(); };
    const handleReplace = (e) => {
        const file = e.target.files[0];
        if (!file || replaceIndex === null) return;
        setImages(prev => {
            const updated = [...prev];
            updated[replaceIndex] = { file, preview: URL.createObjectURL(file) };
            return updated;
        });
        setReplaceIndex(null);
    };
    const handleSetMain = (index) => {
        if (index === 0) return;
        setImages(prev => {
            const updated = [...prev];
            const item = updated.splice(index, 1)[0];
            updated.unshift(item);
            return updated;
        });
    };

    return (
        <>
            <div>
                <div className='lg:p-10 p-3 lg:px-30 flex gap-5 items-center'>
                    <NavLink to={'/products'}>
                        <div className='flex items-center justify-center'>
                            <button>
                                <img className='sm:h-10 h-6 hover:bg-white cursor-pointer rounded-xl' src={back} alt="" />
                            </button>
                        </div>
                    </NavLink>
                    <div className='flex flex-col gap-2'>
                        <h1 className='md:text-5xl text-4xl text-blue'>Update Product</h1>
                        <h1 className='text-neutral-500 md:text-[16px] text-xs tracking-wide'>Fill in the product details</h1>
                    </div>
                </div>
                <div className='flex justify-center w-full items-start h-auto md:px-0 sm:px-3 px-1'>
                    <div className='h-auto 2xl:w-400 xl:w-280 lg:w-190 md:w-175 w-full bg-white rounded-lg shadow-xl  sm:p-2 p-1'>
                        <div className='p-3'>
                            <h1 className='font-bold text-lg text-neutral-600 tracking-wide'>Product Information</h1>
                        </div>
                        <form onSubmit={handleUpdateProduct} className='p-3'>
                            <div>
                                <h1 className='text-neutral-700 font-semibold'>Select the product category</h1>
                            </div>
                            {/* Selector  */}
                            <div className='py-2'>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="appearance-none bg-neutral-50 border w-40 px-2 py-1 border-neutral-300 rounded-lg cursor-pointer hover:bg-neutral-100 outline-none text-neutral-600">
                                    <option value="label">Label</option>
                                    <option value="ribbon">Ribbon</option>
                                    <option value="printer">Printer</option>
                                    <option value="printer_part">Printer Part</option>
                                </select>
                            </div>
                             {category === 'label' && (
                                                           <div>
                                                               <div className='grid sm:p-3 p-0 bg-white rounded-md 2xl:grid-cols-4 xl:grid-cols-3 sm:grid-cols-2 grid-cols-1  sm:gap-10'>
                                                                   <div className='mt-2 space-y-5 '>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Product Name *</h1>
                                                                           <input required value={name} onChange={(e) => setName(e.target.value)} className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product name' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Description *</h1>
                                                                           <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className='lg:w-75 sm:w-60 w-full h-27 border scrollbar-hide  p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product description ' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Product Size </h1>
                                                                           <input value={labelSize} onChange={(e) => setLabelSize(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product size' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Product Paper</h1>
                                                                           <input
                                                                               value={paper}
                                                                               onChange={(e) => { setPaper(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product paper' />
                                                                       </div>
                                                                   </div>
                                                                   <div className='mt-2 space-y-5'>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Label Per Roll </h1>
                                                                           <input value={labelperRoll} onChange={(e) => setLabelperRoll(e.target.value)} className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter label per roll' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Roll Core Size </h1>
                                                                           <input
                                                                               value={coreSize}
                                                                               onChange={(e) => { setCoreSize(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter core size in inch' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Roll Ups </h1>
                                                                           <input
                                                                               value={rollUps}
                                                                               onChange={(e) => { setRollUps(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter roll ups' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Roll Winding </h1>
                                                                           <input
                                                                               value={rollWinding}
                                                                               onChange={(e) => { setRollWinding(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter roll winding' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Label Shape </h1>
                                                                           <input
                                                                               value={labelShape}
                                                                               onChange={(e) => { setLabelShape(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter label shape' />
                                                                       </div>
                                                                   </div>
                                                                   <div className='mt-2 space-y-5'>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'> Label Corner</h1>
                                                                           <input
                                                                               value={labelCorner}
                                                                               onChange={(e) => { setLabelCorner(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Label corner detail' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'> Usage</h1>
                                                                           <input
                                                                               value={labelUsage}
                                                                               onChange={(e) => { setLabelUsage(e.target.value) }}
                                                                               className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Label usage' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Label Color</h1>
                                                                           <input
                                                                               value={labelColor}
                                                                               onChange={(e) => setLabelColor(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product color' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Printer Type</h1>
                                                                           <input
                                                                               value={printerType}
                                                                               onChange={(e) => setPrinterType(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter printer type' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Weight</h1>
                                                                           <input
                                                                               required
                                                                               value={weight}
                                                                               onChange={(e) => setWeight(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter weight in grams' />
                                                                       </div>
                           
                           
                                                                   </div>
                                                                   <div className='mt-2 space-y-5'>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>HSN Code *</h1>
                                                                           <input required value={hsn} onChange={(e) => setHsn(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter code' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Product Price *</h1>
                                                                           <input required value={price} onChange={(e) => setPrice(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product price' />
                                                                       </div>
                                                                       <div className='flex gap-2 items-center'>
                                                                           <input
                           
                                                                               checked={bestseller} onChange={(e) => setBestseller(e.target.checked)}
                           
                                                                               id='bestseller'
                                                                               type='checkbox'
                                                                               className='bg-nutral-300 cursor-pointer w-4 h-4'
                                                                           />
                                                                           <label
                                                                               htmlFor='bestseller'
                                                                               className='text-md font-medium select-none text-neutral-600 tracking-widest cursor-pointer'
                                                                           >
                                                                               Best Selling
                                                                           </label>
                                                                       </div>
                                                                   </div>
                                                               </div>
                           
                                                               <div className='w-full mt-10'>
                                                                   <div className='flex flex-col w-full'>
                                                                       <div className='border overflow-scroll scrollbar-hide rounded-md px-5 border-neutral-300 shadow-sm p-2 w-full h-100 space-y-5'>
                                                                           <div>
                                                                               <h1 className='font-bold text-lg text-neutral-600 tracking-wide'>Product Images </h1>
                                                                           </div>
                           
                                                                           <div className='space-y-3'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Upload Image *</h1>
                           
                                                                               <button
                                                                                   type='button'
                                                                                   onClick={handleUploadClick}
                                                                                   className='px-10 lg:w-75 sm:w-60 w-full py-2 flex justify-center gap-3 font-medium text-neutral-500 rounded-md hover:shadow-lg hover:bg-neutral-100 items-center cursor-pointer bg-neutral-50 shadow-md'
                                                                               >
                                                                                   <img className='h-7' src={upload} alt="" />
                                                                                   Upload Image
                                                                               </button>
                           
                                                                               {/* Hidden inputs */}
                                                                               <input
                                                                                   ref={uploadInputRef}
                                                                                   type="file"
                                                                                   accept="image/*"
                                                                                   multiple
                                                                                   className="hidden"
                                                                                   onChange={handleUpload}
                                                                               />
                                                                               <input
                                                                                   ref={replaceInputRef}
                                                                                   type="file"
                                                                                   accept="image/*"
                                                                                   className="hidden"
                                                                                   onChange={handleReplace}
                                                                               />
                                                                           </div>
                           
                                                                           <div className='grid cursor-pointer sm:grid-cols-2 grid-cols-1 gap-3'>
                                                                               {[...Array(6)].map((_, index) => (
                                                                                   <div
                                                                                       key={index}
                                                                                       className='w-full h-65 bg-neutral-100 relative group'
                                                                                   >
                                                                                       {images[index] ? (
                                                                                           <div className="relative w-full h-full">
                                                                                               <img
                                                                                                   src={images[index].preview}
                                                                                                   alt=""
                                                                                                   className="w-full h-full object-cover"
                                                                                               />
                           
                                                                                               {/* Main Image Badge */}
                                                                                               {index === 0 && (
                                                                                                   <div className="absolute top-2 left-2 bg-blue tracking-wide text-white text-[10px] px-2 py-0.5 rounded">MAIN</div>
                                                                                               )}
                           
                                                                                               <div className="absolute bottom-1 right-1 flex gap-1">
                                                                                                   {/* SET MAIN BUTTON */}
                                                                                                   {index !== 0 && (
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleSetMain(index)}
                                                                                                           className="text-[10px] cursor-pointer p-1 px-2 bg-white border border-neutral-200 rounded-sm hover:bg-neutral-100 font-bold"
                                                                                                       >
                                                                                                           Set Main
                                                                                                       </button>
                                                                                                   )}
                           
                                                                                                   {/* EDIT BUTTON */}
                                                                                                   <button type='button'
                                                                                                       onClick={() => handleEdit(index)}
                                                                                                       className="text-xs p-2 rounded-sm cursor-pointer hover:bg-neutral-100 bg-white"
                                                                                                   >
                                                                                                       <img className='h-3' src={edit} alt="" />
                                                                                                   </button>
                           
                                                                                                   <button type='button'
                                                                                                       onClick={() => handleRemove(index)}
                                                                                                       className="text-xs p-2 bg-red-200 cursor-pointer rounded-sm hover:bg-red-300 text-white"
                                                                                                   >
                                                                                                       <img className='h-3' src={trush} alt="" />
                                                                                                   </button>
                                                                                               </div>
                                                                                           </div>
                                                                                       ) : (
                                                                                           <div className='flex h-full w-full justify-center items-center text-sm text-neutral-400 border-2 border-dashed border-neutral-200'>
                                                                                               <span>No Image {index + 1}</span>
                                                                                           </div>
                                                                                       )}
                                                                                   </div>
                                                                               ))}
                                                                           </div>
                                                                       </div>
                                                                       <div className='flex justify-center items-center mt-3 w-full'>
                                                                           <button type='submit' className='bg-neutral-800 w-full rounded-lg text-neutral-300 font-semibold tracking-wider cursor-pointer hover:bg-neutral-300 hover:text-neutral-800 transition-colors duration-200 px-3 py-3'>{loading ? 'Adding Product....' : 'Add product'}</button>
                                                                       </div>
                                                                   </div>
                                                               </div>
                           
                                                           </div>
                                                       )}
                                                       {category === 'ribbon' && (
                                                           <>
                                                               <div>
                                                                   <div className='grid sm:p-3 p-0 bg-white rounded-md 2xl:grid-cols-4 xl:grid-cols-3 sm:grid-cols-2 grid-cols-1  sm:gap-10'>
                                                                       <div className='mt-2 space-y-5 '>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Product Name *</h1>
                                                                               <input
                                                                                   value={name}
                                                                                   onChange={(e) => setName(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product name' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Description *</h1>
                                                                               <textarea value={description}
                                                                                   onChange={(e) => setDescription(e.target.value)} className='lg:w-75 sm:w-60 w-full h-27 border scrollbar-hide  p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product description ' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Ribbon Size</h1>
                                                                               <input
                                                                                   value={ribbonSize}
                                                                                   onChange={(e) => setRibbonSize(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product size' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Ribbon Grade</h1>
                                                                               <input
                                                                                   value={ribbonGrade}
                                                                                   onChange={(e) => setRibbonGrade(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product grade' />
                                                                           </div>
                                                                       </div>
                                                                       <div className='space-y-5 mt-2'>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Ribbon Color</h1>
                                                                               <input
                                                                                   value={ribbonColor}
                                                                                   onChange={(e) => setRibbonColor(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product color' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Weight</h1>
                                                                               <input
                                                                                   required
                                                                                   value={weight}
                                                                                   onChange={(e) => setWeight(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter weight in grams' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>HSN Code *</h1>
                                                                           <input required value={hsn} onChange={(e) => setHsn(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter code' />
                                                                       </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Product Price *</h1>
                                                                               <input
                                                                               required
                                                                                   value={price}
                                                                                   onChange={(e) => setPrice(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product price' />
                                                                           </div>
                                                                           <div className='flex gap-2 items-center'>
                                                                               <input
                                                                                   checked={bestseller} onChange={(e) => setBestseller(e.target.checked)}
                           
                                                                                   id='bestseller'
                                                                                   type='checkbox'
                                                                                   className='bg-nutral-300 cursor-pointer w-4 h-4'
                                                                               />
                                                                               <label
                                                                                   htmlFor='bestseller'
                                                                                   className='text-md font-medium select-none text-neutral-600 tracking-widest cursor-pointer'
                                                                               >
                                                                                   Best Selling
                                                                               </label>
                                                                           </div>
                                                                       </div>
                           
                                                                   </div>
                                                                   <div className='w-full mt-10'>
                                                                       <div className='flex flex-col w-full'>
                                                                           <div className='border overflow-scroll scrollbar-hide rounded-md px-5 border-neutral-300 shadow-sm p-2 w-full h-100 space-y-5'>
                                                                               <div>
                                                                                   <h1 className='font-bold text-lg text-neutral-600 tracking-wide'>Product Images </h1>
                                                                               </div>
                           
                                                                               <div className='space-y-3'>
                                                                                   <h1 className='tracking-wide font-medium text-neutral-600'>Upload Image *</h1>
                           
                                                                                   <button
                                                                                       type='button'
                                                                                       onClick={handleUploadClick}
                                                                                       className='px-10 lg:w-75 sm:w-60 w-full py-2 flex justify-center gap-3 font-medium text-neutral-500 rounded-md hover:shadow-lg hover:bg-neutral-100 items-center cursor-pointer bg-neutral-50 shadow-md'
                                                                                   >
                                                                                       <img className='h-7' src={upload} alt="" />
                                                                                       Upload Image
                                                                                   </button>
                           
                                                                                   {/* Hidden inputs */}
                                                                                   <input
                                                                                       ref={uploadInputRef}
                                                                                       type="file"
                                                                                       accept="image/*"
                                                                                       multiple
                                                                                       className="hidden"
                                                                                       onChange={handleUpload}
                                                                                   />
                                                                                   <input
                                                                                       ref={replaceInputRef}
                                                                                       type="file"
                                                                                       accept="image/*"
                                                                                       className="hidden"
                                                                                       onChange={handleReplace}
                                                                                   />
                                                                               </div>
                           
                                                                               <div className='grid cursor-pointer sm:grid-cols-2 grid-cols-1 gap-3'>
                                                                                   {[...Array(6)].map((_, index) => (
                                                                                       <div
                                                                                           key={index}
                                                                                           className='w-full h-65 bg-neutral-100 relative group'
                                                                                       >
                                                                                           {images[index] ? (
                                                                                               <div className="relative w-full h-full">
                                                                                                   <img
                                                                                                       src={images[index].preview}
                                                                                                       alt=""
                                                                                                       className="w-full h-full object-cover"
                                                                                                   />
                           
                                                                                                   {/* Main Image Badge */}
                                                                                                   {index === 0 && (
                                                                                                       <div className="absolute top-2 left-2 bg-blue tracking-wide text-white text-[10px] px-2 py-0.5 rounded">MAIN</div>
                                                                                                   )}
                           
                                                                                                   <div className="absolute bottom-1 right-1 flex gap-1">
                                                                                                       {/* SET MAIN BUTTON */}
                                                                                                       {index !== 0 && (
                                                                                                           <button type='button'
                                                                                                               onClick={() => handleSetMain(index)}
                                                                                                               className="text-[10px] cursor-pointer p-1 px-2 bg-white border border-neutral-200 rounded-sm hover:bg-neutral-100 font-bold"
                                                                                                           >
                                                                                                               Set Main
                                                                                                           </button>
                                                                                                       )}
                           
                                                                                                       {/* EDIT BUTTON */}
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleEdit(index)}
                                                                                                           className="text-xs p-2 rounded-sm cursor-pointer hover:bg-neutral-100 bg-white"
                                                                                                       >
                                                                                                           <img className='h-3' src={edit} alt="" />
                                                                                                       </button>
                           
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleRemove(index)}
                                                                                                           className="text-xs p-2 bg-red-200 cursor-pointer rounded-sm hover:bg-red-300 text-white"
                                                                                                       >
                                                                                                           <img className='h-3' src={trush} alt="" />
                                                                                                       </button>
                                                                                                   </div>
                                                                                               </div>
                                                                                           ) : (
                                                                                               <div className='flex h-full w-full justify-center items-center text-sm text-neutral-400 border-2 border-dashed border-neutral-200'>
                                                                                                   <span>No Image {index + 1}</span>
                                                                                               </div>
                                                                                           )}
                                                                                       </div>
                                                                                   ))}
                                                                               </div>
                                                                           </div>
                                                                           <div className='flex justify-center items-center mt-3 w-full'>
                                                                               <button type='submit' className='bg-neutral-800 w-full rounded-lg text-neutral-300 font-semibold tracking-wider cursor-pointer hover:bg-neutral-300 hover:text-neutral-800 transition-colors duration-200 px-3 py-3'>{loading ? 'Adding Product....' : 'Add product'}</button>
                                                                           </div>
                                                                       </div>
                                                                   </div>
                           
                                                               </div>
                                                           </>)}
                                                       {category === 'printer' && (
                                                           <>
                                                               <div>
                                                                   <div className='grid sm:p-3 p-0 bg-white rounded-md 2xl:grid-cols-4 xl:grid-cols-3 sm:grid-cols-2 grid-cols-1  sm:gap-10'>
                                                                       <div className='mt-2 space-y-5 '>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Product Name *</h1>
                                                                               <input
                                                                                   value={name}
                                                                                   onChange={(e) => setName(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product name' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Description *</h1>
                                                                               <textarea value={description}
                                                                                   onChange={(e) => setDescription(e.target.value)} className='lg:w-75 sm:w-60 w-full h-27 border scrollbar-hide  p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product description ' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Brand</h1>
                                                                               <input
                                                                                   value={brand}
                                                                                   onChange={(e) => setBrand(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter brand name' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Resolution</h1>
                                                                               <input
                                                                                   value={resolution}
                                                                                   onChange={(e) => setResolution(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter resolution in DPI' />
                                                                           </div>
                                                                       </div>
                                                                       <div className='space-y-5 mt-2'>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Max Print Speed</h1>
                                                                               <input
                                                                                   value={maxSpeed}
                                                                                   onChange={(e) => setMaxSpeed(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Max speed in IPS' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Max Width</h1>
                                                                               <input
                                                                                   value={maxwidth}
                                                                                   onChange={(e) => setMaxwidth(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='max width in mm' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Max Length</h1>
                                                                               <input
                                                                                   value={maxlength}
                                                                                   onChange={(e) => setMaxlength(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='max length in mm' />
                                                                           </div>
                           
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Physical Dimension</h1>
                                                                               <input
                                                                                   value={dimension}
                                                                                   onChange={(e) => setDimension(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='physical dimension in L x W x H' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Weight</h1>
                                                                               <input
                                                                                   required
                                                                                   value={weight}
                                                                                   onChange={(e) => setWeight(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter weight in grams' />
                                                                           </div>
                                                                       </div>
                                                                       <div className='space-y-5 mt-2'>
                           
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>label Roll Capacity</h1>
                                                                               <input
                                                                                   value={labelcapacity}
                                                                                   onChange={(e) => setLabelcapacity(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='max Roll size' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Ribbon</h1>
                                                                               <input
                                                                                   value={ribbon}
                                                                                   onChange={(e) => setRibbon(e.target.value)}
                           
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='which ribbon supported ?' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Processor</h1>
                                                                               <input
                                                                                   value={processor}
                                                                                   onChange={(e) => setProcessor(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter processor detail' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Memory</h1>
                                                                               <input
                                                                                   value={memory}
                                                                                   onChange={(e) => setMemory(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='RAM | Flash' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Interface</h1>
                                                                               <input
                                                                                   value={interfaces}
                                                                                   onChange={(e) => setInterfaces(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='USB | LAN | WiFi' />
                                                                           </div>
                                                                       </div>
                                                                       <div className='space-y-5 mt-2'>
                           
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Power</h1>
                                                                               <input
                                                                                   value={power}
                                                                                   onChange={(e) => setPower(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter power input' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Operation Switch</h1>
                                                                               <input
                                                                                   value={switches}
                                                                                   onChange={(e) => setSwitches(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Buttons | Switches' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Sensors</h1>
                                                                               <input
                                                                                   value={sensors}
                                                                                   onChange={(e) => setSensors(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Sensor detail' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Accessories</h1>
                                                                               <input
                                                                                   value={accessories}
                                                                                   onChange={(e) => setAccessories(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Included accessories' />
                                                                           </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Limited Warranty</h1>
                                                                               <input
                                                                                   value={limitedwarranty}
                                                                                   onChange={(e) => setLimitedwarranty(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Warranty period' />
                                                                           </div>
                                                                       </div>
                                                                       <div className='space-y-5 mt-2'>
                                                                           <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>HSN Code *</h1>
                                                                           <input required value={hsn} onChange={(e) => setHsn(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter code' />
                                                                       </div>
                                                                           <div className='space-y-1'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Product Price *</h1>
                                                                               <input
                                                                                   value={price}
                                                                                   onChange={(e) => setPrice(e.target.value)}
                                                                                   className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product price' />
                                                                           </div>
                                                                           <div className='flex gap-2 items-center'>
                                                                               <input
                                                                                   checked={bestseller} onChange={(e) => setBestseller(e.target.checked)}
                           
                                                                                   id='bestseller'
                                                                                   type='checkbox'
                                                                                   className='bg-nutral-300 cursor-pointer w-4 h-4'
                                                                               />
                                                                               <label
                                                                                   htmlFor='bestseller'
                                                                                   className='text-md font-medium select-none text-neutral-600 tracking-widest cursor-pointer'
                                                                               >
                                                                                   Best Selling
                                                                               </label>
                                                                           </div>
                           
                                                                       </div>
                           
                                                                   </div>
                                                                   <div className='w-full mt-10'>
                                                                       <div className='flex flex-col w-full'>
                                                                           <div className='border overflow-scroll scrollbar-hide rounded-md px-5 border-neutral-300 shadow-sm p-2 w-full h-100 space-y-5'>
                                                                               <div>
                                                                                   <h1 className='font-bold text-lg text-neutral-600 tracking-wide'>Product Images </h1>
                                                                               </div>
                           
                                                                               <div className='space-y-3'>
                                                                                   <h1 className='tracking-wide font-medium text-neutral-600'>Upload Image *</h1>
                           
                                                                                   <button
                                                                                       type='button'
                                                                                       onClick={handleUploadClick}
                                                                                       className='px-10 lg:w-75 sm:w-60 w-full py-2 flex justify-center gap-3 font-medium text-neutral-500 rounded-md hover:shadow-lg hover:bg-neutral-100 items-center cursor-pointer bg-neutral-50 shadow-md'
                                                                                   >
                                                                                       <img className='h-7' src={upload} alt="" />
                                                                                       Upload Image
                                                                                   </button>
                           
                                                                                   {/* Hidden inputs */}
                                                                                   <input
                                                                                       ref={uploadInputRef}
                                                                                       type="file"
                                                                                       accept="image/*"
                                                                                       multiple
                                                                                       className="hidden"
                                                                                       onChange={handleUpload}
                                                                                   />
                                                                                   <input
                                                                                       ref={replaceInputRef}
                                                                                       type="file"
                                                                                       accept="image/*"
                                                                                       className="hidden"
                                                                                       onChange={handleReplace}
                                                                                   />
                                                                               </div>
                           
                                                                               <div className='grid cursor-pointer sm:grid-cols-2 grid-cols-1 gap-3'>
                                                                                   {[...Array(6)].map((_, index) => (
                                                                                       <div
                                                                                           key={index}
                                                                                           className='w-full h-65 bg-neutral-100 relative group'
                                                                                       >
                                                                                           {images[index] ? (
                                                                                               <div className="relative w-full h-full">
                                                                                                   <img
                                                                                                       src={images[index].preview}
                                                                                                       alt=""
                                                                                                       className="w-full h-full object-cover"
                                                                                                   />
                           
                                                                                                   {/* Main Image Badge */}
                                                                                                   {index === 0 && (
                                                                                                       <div className="absolute top-2 left-2 bg-blue tracking-wide text-white text-[10px] px-2 py-0.5 rounded">MAIN</div>
                                                                                                   )}
                           
                                                                                                   <div className="absolute bottom-1 right-1 flex gap-1">
                                                                                                       {/* SET MAIN BUTTON */}
                                                                                                       {index !== 0 && (
                                                                                                           <button type='button'
                                                                                                               onClick={() => handleSetMain(index)}
                                                                                                               className="text-[10px] cursor-pointer p-1 px-2 bg-white border border-neutral-200 rounded-sm hover:bg-neutral-100 font-bold"
                                                                                                           >
                                                                                                               Set Main
                                                                                                           </button>
                                                                                                       )}
                           
                                                                                                       {/* EDIT BUTTON */}
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleEdit(index)}
                                                                                                           className="text-xs p-2 rounded-sm cursor-pointer hover:bg-neutral-100 bg-white"
                                                                                                       >
                                                                                                           <img className='h-3' src={edit} alt="" />
                                                                                                       </button>
                           
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleRemove(index)}
                                                                                                           className="text-xs p-2 bg-red-200 cursor-pointer rounded-sm hover:bg-red-300 text-white"
                                                                                                       >
                                                                                                           <img className='h-3' src={trush} alt="" />
                                                                                                       </button>
                                                                                                   </div>
                                                                                               </div>
                                                                                           ) : (
                                                                                               <div className='flex h-full w-full justify-center items-center text-sm text-neutral-400 border-2 border-dashed border-neutral-200'>
                                                                                                   <span>No Image {index + 1}</span>
                                                                                               </div>
                                                                                           )}
                                                                                       </div>
                                                                                   ))}
                                                                               </div>
                                                                           </div>
                                                                           <div className='flex justify-center items-center mt-3 w-full'>
                                                                               <button type='submit' className='bg-neutral-800 w-full rounded-lg text-neutral-300 font-semibold tracking-wider cursor-pointer hover:bg-neutral-300 hover:text-neutral-800 transition-colors duration-200 px-3 py-3'>{loading ? 'Adding Product....' : 'Add product'}</button>
                                                                           </div>
                                                                       </div>
                                                                   </div>
                           
                                                               </div>
                                                           </>
                                                       )}
                                                       {category === 'printer_part' && (
                                                           <div>
                                                               <div className='grid sm:p-3 p-0 bg-white rounded-md 2xl:grid-cols-4 xl:grid-cols-3 sm:grid-cols-2 grid-cols-1  sm:gap-10'>
                                                                   <div className='mt-2 space-y-5 '>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Product Name *</h1>
                                                                           <input
                                                                               value={name}
                                                                               onChange={(e) => setName(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product name' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Description *</h1>
                                                                           <textarea value={description}
                                                                               onChange={(e) => setDescription(e.target.value)} className='lg:w-75 sm:w-60 w-full h-27 border scrollbar-hide  p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product description ' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Model Number</h1>
                                                                           <input
                                                                               value={modelNumber}
                                                                               onChange={(e) => setModelNumber(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter model number' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>Warranty</h1>
                                                                           <input
                                                                               value={limitedwarranty}
                                                                               onChange={(e) => setLimitedwarranty(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter warranty period' />
                                                                       </div>
                                                                   </div>
                                                                   <div className='space-y-5 mt-2'>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>HSN Code *</h1>
                                                                           <input required value={hsn} onChange={(e) => setHsn(e.target.value)} className='lg:w-75 sm:w-60 w-full border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter code' />
                                                                       </div>
                                                                       <div className='space-y-1'>
                                                                           <h1 className='tracking-wide font-medium text-neutral-600'>product Price *</h1>
                                                                           <input
                                                                               value={price}
                                                                               onChange={(e) => setPrice(e.target.value)}
                                                                               className='lg:w-75 sm:w-60 w-full  border p-1 px-4 shadow-sm border-neutral-200 rounded-md outline-neutral-500' type="text" placeholder='Enter product price' />
                                                                       </div>
                                                                       <div className='flex gap-2 items-center'>
                                                                           <input
                                                                               checked={bestseller} onChange={(e) => setBestseller(e.target.checked)}
                                                                               id='bestseller'
                                                                               type='checkbox'
                                                                               className='bg-nutral-300 cursor-pointer w-4 h-4'
                                                                           />
                                                                           <label
                                                                               htmlFor='bestseller'
                                                                               className='text-md font-medium select-none text-neutral-600 tracking-widest cursor-pointer'
                                                                           >
                                                                               Best Selling
                                                                           </label>
                                                                       </div>
                                                                   </div>
                           
                                                               </div>
                           
                                                               <div className='w-full mt-10'>
                                                                   <div className='flex flex-col w-full'>
                                                                       <div className='border overflow-scroll scrollbar-hide rounded-md px-5 border-neutral-300 shadow-sm p-2 w-full h-100 space-y-5'>
                                                                           <div>
                                                                               <h1 className='font-bold text-lg text-neutral-600 tracking-wide'>Product Images </h1>
                                                                           </div>
                           
                                                                           <div className='space-y-3'>
                                                                               <h1 className='tracking-wide font-medium text-neutral-600'>Upload Image *</h1>
                           
                                                                               <button
                                                                                   type='button'
                                                                                   onClick={handleUploadClick}
                                                                                   className='px-10 lg:w-75 sm:w-60 w-full py-2 flex justify-center gap-3 font-medium text-neutral-500 rounded-md hover:shadow-lg hover:bg-neutral-100 items-center cursor-pointer bg-neutral-50 shadow-md'
                                                                               >
                                                                                   <img className='h-7' src={upload} alt="" />
                                                                                   Upload Image
                                                                               </button>
                           
                                                                               {/* Hidden inputs */}
                                                                               <input
                                                                                   ref={uploadInputRef}
                                                                                   type="file"
                                                                                   accept="image/*"
                                                                                   multiple
                                                                                   className="hidden"
                                                                                   onChange={handleUpload}
                                                                               />
                                                                               <input
                                                                                   ref={replaceInputRef}
                                                                                   type="file"
                                                                                   accept="image/*"
                                                                                   className="hidden"
                                                                                   onChange={handleReplace}
                                                                               />
                                                                           </div>
                           
                                                                           <div className='grid cursor-pointer sm:grid-cols-2 grid-cols-1 gap-3'>
                                                                               {[...Array(6)].map((_, index) => (
                                                                                   <div
                                                                                       key={index}
                                                                                       className='w-full h-65 bg-neutral-100 relative group'
                                                                                   >
                                                                                       {images[index] ? (
                                                                                           <div className="relative w-full h-full">
                                                                                               <img
                                                                                                   src={images[index].preview}
                                                                                                   alt=""
                                                                                                   className="w-full h-full object-cover"
                                                                                               />
                           
                                                                                               {/* Main Image Badge */}
                                                                                               {index === 0 && (
                                                                                                   <div className="absolute top-2 left-2 bg-blue tracking-wide text-white text-[10px] px-2 py-0.5 rounded">MAIN</div>
                                                                                               )}
                           
                                                                                               <div className="absolute bottom-1 right-1 flex gap-1">
                                                                                                   {/* SET MAIN BUTTON */}
                                                                                                   {index !== 0 && (
                                                                                                       <button type='button'
                                                                                                           onClick={() => handleSetMain(index)}
                                                                                                           className="text-[10px] cursor-pointer p-1 px-2 bg-white border border-neutral-200 rounded-sm hover:bg-neutral-100 font-bold"
                                                                                                       >
                                                                                                           Set Main
                                                                                                       </button>
                                                                                                   )}
                           
                                                                                                   {/* EDIT BUTTON */}
                                                                                                   <button type='button'
                                                                                                       onClick={() => handleEdit(index)}
                                                                                                       className="text-xs p-2 rounded-sm cursor-pointer hover:bg-neutral-100 bg-white"
                                                                                                   >
                                                                                                       <img className='h-3' src={edit} alt="" />
                                                                                                   </button>
                           
                                                                                                   <button type='button'
                                                                                                       onClick={() => handleRemove(index)}
                                                                                                       className="text-xs p-2 bg-red-200 cursor-pointer rounded-sm hover:bg-red-300 text-white"
                                                                                                   >
                                                                                                       <img className='h-3' src={trush} alt="" />
                                                                                                   </button>
                                                                                               </div>
                                                                                           </div>
                                                                                       ) : (
                                                                                           <div className='flex h-full w-full justify-center items-center text-sm text-neutral-400 border-2 border-dashed border-neutral-200'>
                                                                                               <span>No Image {index + 1}</span>
                                                                                           </div>
                                                                                       )}
                                                                                   </div>
                                                                               ))}
                                                                           </div>
                                                                       </div>
                                                                       <div className='flex justify-center items-center mt-3 w-full'>
                                                                           <button type='submit' className='bg-neutral-800 w-full rounded-lg text-neutral-300 font-semibold tracking-wider cursor-pointer hover:bg-neutral-300 hover:text-neutral-800 transition-colors duration-200 px-3 py-3'>{loading ? 'Adding Product....' : 'Add product'}</button>
                                                                       </div>
                                                                   </div>
                                                               </div>
                           
                                                           </div>)}
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}


