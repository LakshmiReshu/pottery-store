import { useEffect, useState, type FormEvent } from 'react'
import './App.css'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

type ApiProduct = {
  id: number
  name: string
  description: string
  price: number
  shape: string
  tone: string
}

type Product = {
  id: number
  name: string
  type: string
  price: string
  priceValue: number
  shape: string
  tone: string
}

type CartItem = { name: string; price: string; priceValue: number; quantity: number }

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [enquirySent, setEnquirySent] = useState(false)
  const [enquirySubmitting, setEnquirySubmitting] = useState(false)
  const [enquiryError, setEnquiryError] = useState('')


  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then((response) => response.json() as Promise<ApiProduct[]>)
      .then((apiProducts) => {
        setProducts(
          apiProducts.map((product) => ({
            id: product.id,
            name: product.name,
            type: product.description,
            price: `₹${product.price.toLocaleString('en-IN')}`,
            priceValue: product.price,
            shape: product.shape,
            tone: product.tone,
          })),
        )
      })
      .catch((error) => console.error('Could not load pottery products:', error))
  }, [])

  function addToBag(product: Product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.name === product.name)
      if (existingItem) {
        return currentCart.map((item) =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...currentCart, { name: product.name, price: product.price, priceValue: product.priceValue, quantity: 1 }]
    })
  }

  function changeQuantity(productName: string, change: number) {
    setCart((currentCart) =>
      currentCart
        .map((item) => item.name === productName ? { ...item, quantity: item.quantity + change } : item)
        .filter((item) => item.quantity > 0),
    )
  }

  const bagCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.priceValue * item.quantity, 0)

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const enquiry = {
      name: String(formData.get('name') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      email: String(formData.get('email') ?? '') || null,
      message: String(formData.get('message') ?? ''),
    }

    setEnquirySubmitting(true)
    setEnquiryError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      })

      if (!response.ok) {
        throw new Error('The server could not save the enquiry')
      }

      setEnquirySent(true)
      form.reset()
    } catch {
      setEnquiryError('Could not send your enquiry. Please try again.')
    } finally {
      setEnquirySubmitting(false)
    }
  }

  return (
    <main className="storefront">
      <div className="announcement">Small-batch pottery, made slowly by hand</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Clay House home">clay house<span>®</span></a>
        <nav aria-label="Main navigation">
          <a href="#collection">Shop</a>
          <a href="#story">Our story</a>
          <a href="#footer">Contact</a>
        </nav>
        <a className="bag-link" href="#bag">Your bag <span>{bagCount}</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Objects for everyday rituals</p>
          <h1>Made by hand.<br /><em>Meant to be held.</em></h1>
          <p className="hero-description">Thoughtful pottery for slow mornings, shared meals, and all the little moments in between.</p>
          <a className="primary-button" href="#collection">Browse the collection <span aria-hidden="true">↗</span></a>
          <p className="handmade-note"><span>✳</span> Every piece is one of a kind</p>
        </div>
        <div className="hero-art" role="img" aria-label="Illustration of handmade pottery on a warm studio shelf">
          <div className="sun"></div>
          <div className="hero-vase vase-one"><i></i></div>
          <div className="hero-vase vase-two"><i></i></div>
          <div className="hero-bowl"></div>
          <div className="shelf"></div>
          <span className="art-caption">shaped by hand · finished with care</span>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">The first collection</p><h2>Pieces to live with</h2></div>
          <a className="text-link" href="#footer">View all pieces <span aria-hidden="true">↗</span></a>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className={`product-art ${product.tone}`}>
                <span className="product-number">0{index + 1}</span>
                <div className={`ceramic ${product.shape}`} aria-hidden="true"><i></i></div>
                <span className="product-stamp">made<br />by hand</span>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.type}</p></div><strong>{product.price}</strong></div>
              <button className="add-button" type="button" onClick={() => addToBag(product)}>
                Add to bag <span aria-hidden="true">+</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="bag-section" id="bag">
        <div className="section-heading">
          <div><p className="eyebrow">Your selections</p><h2>Your bag <span className="bag-total-count">({bagCount})</span></h2></div>
        </div>
        {cart.length === 0 ? (
          <p className="empty-bag">Your bag is empty for now. Add a handmade piece from the collection above.</p>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-row" key={item.name}>
                  <div><h3>{item.name}</h3><p>{item.price} each</p></div>
                  <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
                    <button type="button" onClick={() => changeQuantity(item.name, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => changeQuantity(item.name, 1)} aria-label={`Add one ${item.name}`}>+</button>
                  </div>
                  <strong>₹{(item.priceValue * item.quantity).toLocaleString('en-IN')}</strong>
                </div>
              ))}
            </div>
            <div className="subtotal-row"><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div>
            <p className="shipping-note">Delivery charges can be confirmed when you enquire.</p>
          </>
        )}
      </section>

      <section className="story" id="story">
        <span className="story-mark" aria-hidden="true">✳</span>
        <div><p className="eyebrow">A little about us</p><h2>Not perfectly uniform.<br /><em>Perfectly yours.</em></h2></div>
        <p className="story-copy">Each piece begins as a lump of clay and passes through many patient hands. Small variations in shape and glaze are part of its story—and part of what makes it yours.</p>
      </section>

      <section className="enquiry-section" id="enquiry">
        <div className="enquiry-intro">
          <p className="eyebrow">Questions or custom pieces?</p>
          <h2>Let’s talk<br /><em>about pottery.</em></h2>
          <p>Send an enquiry about a piece, a custom order, or anything else. We’ll get back to you soon.</p>
        </div>
        <form className="enquiry-form" onSubmit={submitEnquiry} onChange={() => {
          setEnquirySent(false)
          setEnquiryError('')
        }}>
          <label>Your name<input name="name" type="text" placeholder="Name" required /></label>
          <label>Phone or WhatsApp<input name="phone" type="tel" placeholder="Your number" required /></label>
          <label>Email <span>(optional)</span><input name="email" type="email" placeholder="you@example.com" /></label>
          <label>Your message<textarea name="message" rows={3} placeholder="Tell us what you have in mind…" required /></label>
          <button className="primary-button" type="submit" disabled={enquirySubmitting}>
            {enquirySubmitting ? 'Sending…' : 'Send enquiry'}
            <span aria-hidden="true">↗</span>
          </button>          {enquiryError && <p role="alert">{enquiryError}</p>}
          {enquirySent && (
            <p className="form-success" role="status">
              Thanks! Your enquiry has been sent and saved.
            </p>
          )}
        </form>
      </section>

      <footer id="footer"><a className="wordmark" href="#top">clay house<span>®</span></a><p>Made with care, in small batches.</p><a className="text-link" href="#enquiry">Get in touch ↗</a></footer>
    </main>
  )
}

export default App
