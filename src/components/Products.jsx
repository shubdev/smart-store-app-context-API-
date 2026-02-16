import React from 'react'

const Products = ({ products }) => {


    return (
        <>
            <section className="my-6">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Products</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                            <img src={product.images[0]} alt={product.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                            <h4 className="text-xl font-bold text-gray-800 mb-2">{product.title}</h4>
                            <div className="text-2xl font-semibold text-gray-700 mb-4">{product.price}</div>

                            <div className="flex gap-3">
                                <button className={`${product.addToCartStyle === 'black'
                                    ? 'bg-black text-white'
                                    : 'bg-gray-400 text-white'
                                    } px-6 py-2 rounded-lg font-medium hover:opacity-90 transition`}>
                                    Add to Cart
                                </button>
                                <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                                    Wishlist
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default Products