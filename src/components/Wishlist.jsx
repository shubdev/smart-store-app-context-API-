import React from 'react'

const Wishlist = ({items}) => {
    return (
        <>
            <section className='max-w-8xl py-8'>
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Wishlist</h3>

                <div className="space-y-4 mb-6">
                    {items.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-center">

                            {/* Left - Product name and price */}
                            <div className="text-lg font-medium text-gray-800">
                                {item.name} - ₹{item.price}
                            </div>

                            {/* Right - Quantity controls and Remove button */}
                            <div className="flex items-center gap-3">
                                <button
                                    // onClick={() => removeItem(item.id)}
                                    className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900 transition"
                                >
                                    Move to Cart
                                </button>

                                <button
                                    // onClick={() => removeItem(item.id)}
                                    className="bg-red-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-600 transition ml-3"
                                >
                                    Remove
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

            </section>
        </>)
}

export default Wishlist