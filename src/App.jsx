import { useState, useContext } from 'react'
import './App.css'
import products from './assets/products.json'
import ContextData from './contextAPI/ContextData.jsx';
function App() {

  const { products } = useContext(ContextData)

  const [cartList, setCartList] = useState([]);  //onclick pe store product data to show on cart page.
  const [wishList, setWishList] = useState([]);

  const isInWishlist = wishList.some(
    item => item.id === products.id
  );

  let handleAddToCart = (product) => {
    if (cartList.some(item => item.id === product.id)) {

      // let exist = cartList.find((f) => f.id === product.id)
      // console.log({...exist,quantity: exist.quantity + 1});
      // exist.quantity = exist.quantity + 1;
      // setCartList([...cartList, exist])  

      let newArr = cartList.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 }
        } else {
          return item
        }
      })
      setCartList(newArr);
      return;
    }

    let newObj = { ...product, quantity: 1 }
    setCartList([...cartList, newObj]);
    // setCartList([...cartList, { id: product.id, title: product.title, price: product.price, quantity: 1 }]); //bad approach

  }

  let handleRemoveCart = (id) => {
    let newArr = cartList.filter((item) => item.id !== id);
    setCartList(newArr);
  }

  let handleWishList = (product) => {
    // if (wishList.some(item => item.id === product.id)) {
    //   alert("Item Already in wishlist");
    //   return;
    // }

    setWishList((prevWishlist) => {
      let exist = prevWishlist.find((f) => f.id === product.id);  //find same cart in wishlist.

      if (exist) {
        return prevWishlist.filter(item => item.id !== product.id) //filter if it is in remove it.
      }
      else {
        return [...prevWishlist, product] //add product 
      }
    })

  }

  console.log(isInWishlist);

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
              Cart: {cartList.length}
            </span>
            <span className="bg-gray-100 px-4 py-2 rounded-3xl text-gray-700 font-medium">
              Wishlist: {wishList.length}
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
            {products.map((product, id) => (

              <div key={id} className="bg-white p-6 rounded-xl shadow-sm">
                <img src={product.images[0]} alt={product.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                <h4 className="text-xl font-bold text-gray-800 mb-2">{product.title}</h4>
                <div className="text-2xl font-semibold text-gray-700 mb-4">{product.price}</div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      handleAddToCart(product)
                    }}
                    className={`${product.addToCartStyle === 'black'
                      ? 'bg-gray-400 text-white'
                      : 'bg-black text-white'
                      } px-6 py-2 rounded-lg font-medium hover:opacity-90 transition`}>
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleWishList(product)}

                    className={`bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition 
                     ${isInWishlist
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
                      `}>

                    {
                      isInWishlist ? "Add Wishlist🤍" : "Remove Wishlist❤️"
                    }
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
            {cartList.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-center">

                {/* Left - Product name and price */}
                <div className="text-lg font-medium text-gray-800">
                  {item.title} - ₹{item.price}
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
                    onClick={() => {
                      handleRemoveCart(item.id)
                    }}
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
        </section >

        {/* wishlist */}
        < section className='max-w-8xl py-8' >
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Wishlist</h3>

          <div className="space-y-4 mb-6">
            {wishList.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-center">

                {/* Left - Product name and price */}
                <div className="text-lg font-medium text-gray-800">
                  {item.title} - ₹{item.price}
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

        </section >
      </div >
    </>
  )
}

export default App
