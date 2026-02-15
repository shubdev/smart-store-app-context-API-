import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import products from './assets/products.json';
function App() {
  const [count, setCount] = useState(0)

  // const products = [
  //   { name: 'Keyboard', price: '₹1200', addToCartStyle: 'black' },
  //   { name: 'Mouse', price: '₹800', addToCartStyle: 'black' },
  //   { name: 'Monitor', price: '₹15000', addToCartStyle: 'black' },
  //   { name: 'Headphones', price: '₹2500', addToCartStyle: 'black' },
  //   { name: 'Headphones', price: '₹2500', addToCartStyle: 'black' },
  // ];

  console.log("products", products);


  const [items, setItems] = useState([
    { id: 1, name: 'Headphones', price: 2500, quantity: 1 },
    { id: 2, name: 'Keyboard', price: 1200, quantity: 2 }
  ]);
  return (
    <>
      <div className="px-22 py-12 min-h-screen bg-[#f4f6fa]">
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

        {/* products */}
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

        {/*cart */}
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
      </div >
    </>
  )
}

export default App
