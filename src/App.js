import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Search, Menu, X, ChevronRight, Star, CheckCircle, Users, Truck, Phone, Mail, MapPin } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Organic Fertilizer', category: 'Fertilizers', price: 45, unit: '50kg bag', image: '🌱', stock: 50, rating: 4.8 },
  { id: 2, name: 'Premium Corn Seeds', category: 'Seeds', price: 120, unit: '10kg', image: '🌽', stock: 30, rating: 4.9 },
  { id: 3, name: 'Rice Seeds', category: 'Seeds', price: 95, unit: '25kg', image: '🌾', stock: 40, rating: 4.7 },
  { id: 4, name: 'Bio Pesticide Spray', category: 'Pesticides', price: 65, unit: '5L', image: '💧', stock: 25, rating: 4.6 },
  { id: 5, name: 'Professional Garden Tools', category: 'Tools', price: 180, unit: 'set', image: '🛠️', stock: 15, rating: 4.9 },
  { id: 6, name: 'Irrigation System', category: 'Equipment', price: 220, unit: '100m', image: '🚰', stock: 20, rating: 4.8 },
  { id: 7, name: 'Hybrid Tomato Seeds', category: 'Seeds', price: 35, unit: '1kg', image: '🍅', stock: 60, rating: 4.7 },
  { id: 8, name: 'NPK Complete Fertilizer', category: 'Fertilizers', price: 85, unit: '50kg bag', image: '🌿', stock: 35, rating: 4.8 }
];

const TESTIMONIALS = [
  { name: 'John Adebayo', role: 'Farm Owner, Lagos', text: 'AgroSupply transformed my farming business. Quality products delivered on time, every time.', rating: 5 },
  { name: 'Mary Okonkwo', role: 'Agricultural Consultant', text: 'The best agricultural supply platform in Nigeria. Their product range is exceptional.', rating: 5 },
  { name: 'Ibrahim Musa', role: 'Commercial Farmer', text: 'Fast delivery and genuine products. I recommend AgroSupply to all farmers.', rating: 5 }
];

export default function AgroSupplyApp() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const submitOrder = () => {
    setOrderSubmitted(true);
    setTimeout(() => {
      setCart([]);
      setOrderSubmitted(false);
      setPage('home');
    }, 3000);
  };

  const NavBar = () => (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setPage('home')}>
            <span className="text-4xl">🌾</span>
            <span className="text-2xl font-bold text-green-700">AgroSupply</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setPage('home')} className="text-gray-700 hover:text-green-600 font-medium">Home</button>
            <button onClick={() => setPage('about')} className="text-gray-700 hover:text-green-600 font-medium">About</button>
            <button onClick={() => setPage('products')} className="text-gray-700 hover:text-green-600 font-medium">Products</button>
            <button onClick={() => setPage('contact')} className="text-gray-700 hover:text-green-600 font-medium">Contact</button>
            <button onClick={() => setPage('cart')} className="relative bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition flex items-center space-x-2">
              <ShoppingCart size={20} />
              <span>Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4">
            <button onClick={() => { setPage('home'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700 hover:text-green-600">Home</button>
            <button onClick={() => { setPage('about'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700 hover:text-green-600">About</button>
            <button onClick={() => { setPage('products'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700 hover:text-green-600">Products</button>
            <button onClick={() => { setPage('contact'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700 hover:text-green-600">Contact</button>
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="pt-20">
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="md:w-2/3">
            <p className="text-green-200 font-semibold mb-4 text-lg">BEST AGRO COMPANY</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Bring Growth Fresh<br />
              <span className="text-green-300">Agriculture</span>
            </h1>
            <p className="text-xl mb-8 text-green-100 max-w-2xl">
              Meticulously manufactured while placing emphasis on essential components. Locations wherein crucial elements are present.
            </p>
            <button 
              onClick={() => setPage('products')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition inline-flex items-center space-x-2"
            >
              <span>Shop Now</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-green-600 font-semibold mb-2">WHY CHOOSE US</p>
            <h2 className="text-4xl font-bold text-gray-800">Be Healthy & Eat Only Fresh<br />Vegetables Firm</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-8 rounded-xl text-center hover:shadow-lg transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-gray-600">Only the best quality agricultural products sourced from trusted manufacturers.</p>
            </div>
            <div className="bg-green-50 p-8 rounded-xl text-center hover:shadow-lg transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery to your farm location across Nigeria.</p>
            </div>
            <div className="bg-green-50 p-8 rounded-xl text-center hover:shadow-lg transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Support</h3>
              <p className="text-gray-600">Professional agricultural advisors ready to help you succeed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-green-600 font-semibold mb-2">FRESH FROM FARM</p>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <button 
              onClick={() => setPage('products')}
              className="text-green-600 font-semibold inline-flex items-center hover:text-green-700"
            >
              View All Products <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
                <div className="p-6 text-center bg-green-50">
                  <div className="text-7xl mb-4">{product.image}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-orange-400 fill-orange-400' : 'text-gray-300'} />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <p className="text-green-600 font-bold text-2xl mb-4">${product.price}</p>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-green-600 font-semibold mb-2">TESTIMONIALS</p>
            <h2 className="text-4xl font-bold text-gray-800">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <div key={idx} className="bg-green-50 p-8 rounded-xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">{testimonial.text}</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-green-700 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Farm?</h2>
          <p className="text-xl mb-8 text-green-100">Get access to premium agricultural products delivered to your doorstep</p>
          <button 
            onClick={() => setPage('products')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition"
          >
            Start Shopping Now
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🌾</span>
                <span className="text-xl font-bold text-white">AgroSupply</span>
              </div>
              <p className="text-sm">Your trusted partner in agricultural excellence.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <button onClick={() => setPage('about')} className="block mb-2 hover:text-green-400">About Us</button>
              <button onClick={() => setPage('products')} className="block mb-2 hover:text-green-400">Products</button>
              <button onClick={() => setPage('contact')} className="block mb-2 hover:text-green-400">Contact</button>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Categories</h4>
              <p className="mb-2">Seeds</p>
              <p className="mb-2">Fertilizers</p>
              <p className="mb-2">Equipment</p>
              <p className="mb-2">Tools</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact Us</h4>
              <p className="flex items-center mb-2"><Phone size={16} className="mr-2" /> +234 800 123 4567</p>
              <p className="flex items-center mb-2"><Mail size={16} className="mr-2" /> info@agrosupply.ng</p>
              <p className="flex items-center"><MapPin size={16} className="mr-2" /> Lagos, Nigeria</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 AgroSupply. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );

  const ProductsPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Our Products</h1>
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition">
              <div className="p-6 text-center bg-green-50">
                <div className="text-7xl mb-4">{product.image}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-orange-400 fill-orange-400' : 'text-gray-300'} />
                  ))}
                </div>
                <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                <p className="text-green-600 font-bold text-2xl mb-2">${product.price}</p>
                <p className="text-sm text-gray-500 mb-4">Per {product.unit} • {product.stock} in stock</p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Shopping Cart</h2>
            <button onClick={() => setPage('products')} className="text-green-600 hover:text-green-700 font-semibold">
              ← Continue Shopping
            </button>
          </div>
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-xl mb-6">Your cart is empty</p>
              <button onClick={() => setPage('products')} className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700">
                Browse Products
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between border-b pb-4">
                    <div className="flex items-center space-x-4">
                      <span className="text-5xl">{item.image}</span>
                      <div>
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p className="text-gray-600">${item.price} per {item.unit}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-3">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-2 bg-gray-200 rounded hover:bg-gray-300">
                          <Minus size={16} />
                        </button>
                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-2 bg-gray-200 rounded hover:bg-gray-300">
                          <Plus size={16} />
                        </button>
                      </div>
                      <p className="font-bold text-xl w-24 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={24} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-6">
                <div className="flex justify-between text-2xl font-bold mb-8">
                  <span>Total:</span>
                  <span className="text-green-600">${total.toFixed(2)}</span>
                </div>
                <button onClick={() => setPage('checkout')} className="w-full bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 transition font-bold text-lg">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const CheckoutPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8">Checkout</h2>
          {orderSubmitted ? (
            <div className="text-center py-16">
              <div className="text-7xl mb-6">✅</div>
              <h3 className="text-3xl font-bold text-green-600 mb-4">Order Placed Successfully!</h3>
              <p className="text-gray-600 text-lg">Thank you for your purchase. We will contact you shortly.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block font-semibold mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Farm Location</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block font-semibold mb-2">Delivery Address</label>
                  <textarea rows="3" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-lg mb-8">
                <h3 className="font-bold text-xl mb-4">Order Summary</h3>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between mb-3">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-green-200 pt-4 mt-4 flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex space-x-4">
                <button onClick={() => setPage('cart')} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-semibold">
                  Back to Cart
                </button>
                <button onClick={submitOrder} className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-bold">
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">About AgroSupply</h1>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <p className="text-gray-700 mb-4 text-lg">
            AgroSupply is Nigeria's leading agricultural supply platform, dedicated to providing farmers with premium quality products and exceptional service.
          </p>
          <p className="text-gray-700 mb-4 text-lg">
            We understand the challenges farmers face, and we're committed to making agricultural supplies accessible, affordable, and reliable.
          </p>
          <p className="text-gray-700 text-lg">
            Our mission is to empower farmers with the tools and resources they need to achieve agricultural excellence and food security.
          </p>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="text-green-600 mr-3" size={24} />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-600">+234 800 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="text-green-600 mr-3" size={24} />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-600">info@agrosupply.ng</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-green-600 mr-3" size={24} />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-600">Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4">Send Us a Message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      {page === 'home' && <HomePage />}
      {page === 'products' && <ProductsPage />}
      {page === 'cart' && <CartPage />}
      {page === 'checkout' && <CheckoutPage />}
      {page === 'about' && <AboutPage />}
      {page === 'contact' && <ContactPage />}
    </div>
  );
}