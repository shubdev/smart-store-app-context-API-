import React from 'react'

const Cart = ({ items }) => {
    return (
        <>
            <section className="max-w-8xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Cart</h3>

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
                                    // onClick={() => updateQuantity(item.id, -1)}
                                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-gray-700 font-bold transition"
                                >
                                    -
                                </button>

                                <span className="w-12 text-center font-semibold text-gray-800">
                                    {item.quantity}
                                </span>

                                <button
                                    // onClick={() => updateQuantity(item.id, 1)}
                                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-gray-700 font-bold transition"
                                >
                                    +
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

                {/* Total */}
                <div className="text-2xl font-bold text-gray-800">
                    Total: ₹{"2332"}
                </div>
            </section>
        </>
    )
}

export default Cart