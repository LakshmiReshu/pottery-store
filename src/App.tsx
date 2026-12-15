import { useState } from 'react'
import './App.css'

const products = [
  { name: 'Sunrise mug', type: 'Hand-thrown stoneware', price: '₹850', shape: 'mug', tone: 'clay' },
  { name: 'Everyday bowl', type: 'Glazed in a soft sea green', price: '₹1,200', shape: 'bowl', tone: 'sage' },
  { name: 'Little bud vase', type: 'Made for a single stem', price: '₹950', shape: 'vase', tone: 'sand' },
]

function App() {
  const [bagCount, setBagCount] = useState(0)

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
        <a className="bag-link" href="#collection">Your bag <span>{bagCount}</span></a>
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
              <button className="add-button" type="button" onClick={() => setBagCount((count) => count + 1)}>
                Add to bag <span aria-hidden="true">+</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <span className="story-mark" aria-hidden="true">✳</span>
        <div><p className="eyebrow">A little about us</p><h2>Not perfectly uniform.<br /><em>Perfectly yours.</em></h2></div>
        <p className="story-copy">Each piece begins as a lump of clay and passes through many patient hands. Small variations in shape and glaze are part of its story—and part of what makes it yours.</p>
      </section>

      <footer id="footer"><a className="wordmark" href="#top">clay house<span>®</span></a><p>Made with care, in small batches.</p><a className="text-link" href="mailto:hello@clayhouse.example">Get in touch ↗</a></footer>
    </main>
  )
}

export default App
