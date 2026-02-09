import React, { useEffect, useState } from 'react'
import plus from '/assets/svg/plus.svg'
import edit from '/assets/svg/edit.svg'
import trush from '/assets/svg/trush.svg'
import search_icon from '/assets/svg/search_icon.svg'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useToast } from '../../../context/ToastContext.jsx'
import { ShopContext } from '../../../context/ShopContext.jsx'
import { useContext } from 'react'


const AllProduct = () => {
      const{token,backendUrl}=useContext(ShopContext)
  
  const { showToast } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productIdToDelete, setProductIdToDelete] = useState(null);
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/products/list`)
      if (response.data.success) {
        setProducts(response.data.products)
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      showToast("Failed to load products", 'warning')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // TRIGGER MODAL
  const confirmDelete = (id) => {
    setProductIdToDelete(id);
    setShowDeleteModal(true);
  };

  // FINAL BACKEND DELETE CALL
  const handleFinalDelete = async () => {
    try {
      const response = await axios.post(`${backendUrl}/api/products/remove`, { id: productIdToDelete }, {headers: { token }});
      if (response.data.success) {
        showToast("Product removed successfully", 'info');
        setProducts(prev => prev.filter(item => item._id !== productIdToDelete));
      }
      setShowDeleteModal(false);
    } catch (error) {
      showToast("Error deleting product", 'error');
    }
  };

  const handleEdit = (id) => {
    navigate(`/products/edit/${id}`)
  }

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className='relative'>
      <div>
        <div className='lg:p-10 p-3 lg:px-30 flex justify-between items-center'>
          <div className='flex flex-col gap-2'>
            <h1 className='md:text-5xl text-4xl text-blue font-bold uppercase'>Products</h1>
            <h1 className='text-neutral-500 md:text-md text-xs tracking-wide'>Manage your product inventory</h1>
          </div>
          <NavLink to={'/products/add-new'}>
            <div>
              <button className='md:px-4 px-2 flex items-center md:gap-2 gap-1 md:text-[16px] text-xs md:py-1 py-1 rounded-xl cursor-pointer bg-blue text-sky'>
                <img className='md:h-5 h-4' src={plus} alt="" />Add Product
              </button>
            </div>
          </NavLink>
        </div>

        <div className='flex justify-center items-start h-150 md:px-0 sm:px-3 px-1'>
          <div className='h-150 2xl:w-400 xl:w-280 lg:w-190 md:w-175 w-full bg-white rounded-lg shadow-xl sm:p-2 p-1'>
            <div className='h-full flex flex-col gap-3 sm:p-3 p-1 w-full rounded-lg'>

              <div className='h-10 flex items-center px-5 rounded-lg border border-neutral-300 bg-neutral-50'>
                <div className='flex items-center gap-4'>
                  <img className='sm:h-5 h-4' src={search_icon} alt="" />
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className='outline-none md:w-200 w-75 bg-transparent'
                    type="text"
                    placeholder='Search product by name or category'
                  />
                </div>
              </div>

              <div className='h-full w-full overflow-y-scroll scrollbar-hide rounded-lg border border-neutral-300'>
                <div className='border-b text-xs md:text-[15px] bg-neutral-50 text-neutral-500 rounded-t-lg border-neutral-300 p-3 w-full h-12 grid grid-cols-[40%_25%_20%_20%]'>
                  <h1 className=''>Product</h1>
                  <h1 className=''>Category</h1>
                  <h1 className=''>Price</h1>
                  <h1 className='sm:text-center text-center sm:px-10 px-0'>Action</h1>
                </div>

                <div>
                  {loading ? (
                    <div className='p-10 text-center text-neutral-400'>Loading inventory...</div>
                  ) : filteredProducts.length > 0 ? (
                    filteredProducts.map((item) => (
                      <div key={item._id} className='border-b md:text-[16px] text-[10px] lg:text-md bg-white hover:bg-neutral-50 cursor-pointer transition-colors duration-200 border-neutral-300 sm:p-3 p-1 w-full sm:h-15 h-10 grid grid-cols-[40%_25%_20%_20%]'>
                        <div className='flex sm:gap-3 gap-1 items-center'>
                          <img
                            className='sm:h-9 h-6 w-6 sm:w-9 rounded-sm bg-neutral-300 object-cover'
                            src={`${backendUrl}/uploads/${item.images[0]}`}
                            alt={item.name}
                          />
                          <h1 className='line-clamp-1 sm:w-75 w-23 font-medium'>{item.name}</h1>
                        </div>
                        <div className='flex items-center'>
                          <h1 className='capitalize'>{item.category}</h1>
                        </div>
                        <div className='flex items-center'>
                          <h1 className='flex sm:gap-1 gap-0.5'>₹<span>{item.price}</span></h1>
                        </div>
                        <div className='flex lg:justify-center sm:justify-end items-center lg:gap-3 gap-1'>
                          <button onClick={() => handleEdit(item._id)} className='py-1 lg:px-2 px-1 rounded-md cursor-pointer hover:bg-gradient-to-b from-blue-50 to-sky-200'>
                            <img className='lg:h-5 sm:h-4 h-3' src={edit} alt="Edit" />
                          </button>
                          {/* UPDATED: Calls confirmDelete instead of deleteProduct */}
                          <button onClick={() => confirmDelete(item._id)} className='py-1 lg:px-2 px-1 rounded-md cursor-pointer hover:bg-gradient-to-b from-red-50 to-rose-200'>
                            <img className='lg:h-5 sm:h-4 h-3' src={trush} alt="Delete" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className='p-10 text-center text-neutral-400'>
                      {searchTerm ? `No products matching "${searchTerm}"` : 'No products found.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE FRIENDLY DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <h2 className="text-xl font-bold text-neutral-800">Delete Product?</h2>
            <p className="text-neutral-500 mt-2">This action cannot be undone. Are you sure you want to remove this product from your inventory?</p>

            <div className="flex flex-col gap-3 mt-6">
              <button
                onClick={handleFinalDelete}
                className="w-full py-3   cursor-pointer bg-red-500 text-white rounded-xl font-semibold active:scale-95 transition-transform"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="w-full py-3 cursor-pointer bg-neutral-100 text-neutral-600 rounded-xl font-semibold active:scale-95 transition-transform"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AllProduct