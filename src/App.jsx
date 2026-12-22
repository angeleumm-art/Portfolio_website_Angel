import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'
import CartNavLink from './CartNavLink'
import SiteFooter from './SiteFooter'
import './App.css'

function App() {
  useEffect(() => {
    document.body.classList.add('cover-page')
    return () => document.body.classList.remove('cover-page')
  }, [])

  const pinterestPhotos = [
    { image: '/images/cake-whimsy-lily.jpg', slug: 'whimsy-lily', name: 'Whimsy Lily' },
    {
      image: '/images/cake-vintage-raspberry.jpg',
      slug: 'vintage-raspberry',
      name: 'Vintage Raspberry',
    },
    { image: '/images/cake-spring-florals.jpg', slug: 'spring-florals', name: 'Spring Florals' },
    {
      image: '/images/cake-strawberry-matcha.jpg',
      slug: 'strawberry-matcha',
      name: 'Strawberry Matcha',
    },
  ]

  const holidayCakes = [
    {
      image: '/images/holiday-gallery-2.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love and pearl cakes with candles',
    },
    {
      image: '/images/holiday-gallery-1.jpg',
      slug: 'matcha-christmas-tree',
      name: 'Matcha Christmas Tree and Pearl Princess cakes',
    },
    {
      image: '/images/holiday-gallery-3.jpg',
      slug: 'matcha-christmas-tree',
      name: 'Matcha Christmas Tree and Pearl Princess cakes',
    },
    {
      image: '/images/holiday-gallery-4.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love cake beside Strawberry Snow',
    },
    {
      image: '/images/holiday-gallery-5.jpg',
      slug: 'strawberry-snow',
      name: 'Strawberry Snow cake with powdered strawberries and rosemary',
    },
    {
      image: '/images/holiday-gallery-6.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love cake with a red bow and a candle',
    },
    {
      image: '/images/holiday-gallery-7.jpg',
      slug: 'christmas-wreath',
      name: 'Christmas Wreath cake with a gold star',
    },
    {
      image: '/images/holiday-gallery-8.jpg',
      slug: 'strawberry-snow',
      name: 'Strawberry Snow cake at the marble counter',
    },
    {
      image: '/images/holiday-gallery-9.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love cake with a red ribbon and a candle',
    },
  ]

  return (
    <div className="site cover-page">
      <header className="topbar">
        <BrandMark />
        <nav className="top-nav" aria-label="Main sections">
          <Link to="/about" className="small-link">
            About
          </Link>
          <Link to="/order" className="small-link">
            Order Now
          </Link>
          <Link to="/weddings" className="small-link">
            Wedding Cakes/Events
          </Link>
          <Link to="/merch" className="small-link">
            Merch
          </Link>
          <Link to="/gift-cards" className="small-link">
            Gift Cards
          </Link>
          <Link to="/faqs" className="small-link">
            FAQs
          </Link>
        </nav>
        <CartNavLink />
      </header>

      <p className="brand-logo">Angelle Sucre</p>

      <section className="hero">
        <div className="hero-text">
          <div className="hero-photo-row">
            <Link to="/order" className="hero-photo-band">
              <img
                src="/images/cover-christmas-center.jpg"
                alt="Guest in a red sweater with a strawberry cake at a marble counter"
                className="hero-invite-image"
              />
              <img
                src="/images/cover-christmas.jpg"
                alt="Angelle with a Christmas wreath cake and a gift-box cake tied with red bows"
                className="hero-invite-image"
              />
              <img
                src="/images/cover-christmas-right.jpg"
                alt="Raspberry Love cake with a red bow and a candle"
                className="hero-invite-image"
              />
              <span className="hero-order-btn">Order our holiday cakes now</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="page-lower">
      <section className="pinterest-band" aria-label="Loved on Pinterest">
      <div className="hero-actions">
        <a
          href="https://www.pinterest.com/angellesucre"
          className="button primary"
          target="_blank"
          rel="noreferrer"
        >
          Loved on Pinterest
        </a>
        <Link to="/order/custom-cake" className="button ghost">
          Start Custom Order
        </Link>
      </div>

      <section className="hero-collage" aria-label="Photo highlights">
        {pinterestPhotos.map((item, index) => (
          <Link
            key={item.image}
            to={`/order/${item.slug}`}
            className={`pin pin-${index + 1} pin-link`}
            style={{ '--photo': `url(${item.image})` }}
            aria-label={`Order ${item.name}`}
          />
        ))}
      </section>
      </section>

      <section id="gallery" className="section">
        <div className="section-title-row">
          <h2>Happy holidays from Angelle</h2>
        </div>
        <div className="holiday-gallery">
          {holidayCakes.map((item) => (
            <Link
              key={item.image}
              to={`/order/${item.slug}`}
              className="holiday-gallery-link"
              aria-label={`Order ${item.name}`}
            >
              <img src={item.image} alt={item.name} />
            </Link>
          ))}
        </div>
      </section>
      </div>

      <section id="order" className="order section">
        <p className="brand-logo order-brand-logo">Angelle Sucre</p>
        <p>
          Add your cake to your cart, then send your order by email — we&apos;ll take it from
          there and make your celebration feel heavenly &lt;3.
        </p>
        <Link className="button primary" to="/order">
          Order Now
        </Link>
      </section>
      <SiteFooter />
    </div>
  )
}

export default App
