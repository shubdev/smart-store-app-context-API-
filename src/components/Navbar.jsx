import React from 'react'

const Navbar = () => {
    return (
        <>
            <nav className="bg-white shadow-lg px-10 py-6 flex justify-between items-center rounded-xl">

                {/* Left - Logo */}
                <div className="flex items-center gap-3 text-2xl font-bold text-gray-800">
                    <i className="ri-shopping-cart-fill text-gray-600"></i>
                    <span>Smart Store</span>
                </div>

                {/* Right - Cart, Wishlist, Toggle */}
                <div className="flex gap-6 items-center">
                    <span className="bg-gray-100 px-4 py-2 rounded-3xl text-gray-700 font-medium">
                        Cart: 2
                    </span>
                    <span className="bg-gray-100 px-4 py-2 rounded-3xl text-gray-700 font-medium">
                        Wishlist: 0
                    </span>
                    <button className="border-2 border-black px-6 py-2 rounded-lg text-gray-800 font-medium hover:bg-gray-50 transition">
                        Toggle Theme
                    </button>
                </div>

            </nav>
        </>
    )
}

export default Navbar