import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, useDispatch, useSelector } from 'react-redux'
import './index.css'
import { addToCart, clearCart, decreaseQuantity, removeFromCart, store } from './store'

const products = [
  { id: 1, name: 'Linen carry tote', category: 'Everyday carry', price: 38, color: 'sage', initials: 'LT' },
  { id: 2, name: 'Studio ceramic mug', category: 'Morning ritual', price: 24, color: 'clay', initials: 'CM' },
  { id: 3, name: 'Soft knit throw', category: 'Slow living', price: 72, color: 'ink', initials: 'KT' },
]

function Header({ onCartClick, cartCount }) {
  return <header className="site-header"><div className="brand-mark"><span>O</span> Object / Daily</div><button className="cart-button" type="button" onClick={onCartClick}>Cart <span className="cart-count">{cartCount}</span></button></header>
}

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const quantity = useSelector((state) => state.cart.items.find((item) => item.id === product.id)?.quantity || 0)
  return <article className="product-card"><div className={`product-art ${product.color}`}><span>{product.initials}</span></div><div className="product-info"><div><span className="product-category">{product.category}</span><h2>{product.name}</h2></div><strong>${product.price}</strong></div><button className="add-button" type="button" onClick={() => dispatch(addToCart(product))}>{quantity ? `In cart · ${quantity}` : 'Add to cart'} <span>+</span></button></article>
}

function CartView({ onBack }) {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return <section className="cart-view"><div className="section-heading"><div><span className="eyebrow">Your selection</span><h1>Cart</h1></div><button className="back-button" type="button" onClick={onBack}>← Continue shopping</button></div>{items.length === 0 ? <div className="empty-cart"><p>Your cart is waiting for a good object.</p><button className="primary-button" type="button" onClick={onBack}>Browse objects</button></div> : <><div className="cart-list">{items.map((item) => <div className="cart-row" key={item.id}><div className={`cart-thumb ${item.color}`}>{item.initials}</div><div className="cart-name"><span>{item.category}</span><strong>{item.name}</strong></div><div className="quantity-control"><button type="button" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button><span>{item.quantity}</span><button type="button" onClick={() => dispatch(addToCart(item))}>+</button></div><strong className="row-total">${item.price * item.quantity}</strong><button className="remove-button" type="button" onClick={() => dispatch(removeFromCart(item.id))}>x</button></div>)}</div><div className="cart-summary"><span>Subtotal</span><strong>${total}</strong><button className="primary-button" type="button">Checkout <span>→</span></button><button className="clear-button" type="button" onClick={() => dispatch(clearCart())}>Clear cart</button></div></>}</section>
}

function App() {
  const [view, setView] = useState('shop')
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0))
  return <main className="app-shell"><Header onCartClick={() => setView('cart')} cartCount={cartCount} />{view === 'shop' ? <><section className="hero"><span className="eyebrow">Curated objects · 01</span><h1>Good things,<br /><em>simply chosen.</em></h1><p>A small edit of useful, beautiful pieces for the everyday.</p></section><section className="catalog"><div className="catalog-heading"><span>Featured objects</span><span>{products.length} pieces</span></div><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section></> : <CartView onBack={() => setView('shop')} />}</main>
}

createRoot(document.getElementById('root')).render(<StrictMode><Provider store={store}><App /></Provider></StrictMode>)
