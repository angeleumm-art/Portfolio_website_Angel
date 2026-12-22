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

  const gallery = [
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
    { image: '/images/cake-soft-chocolate.jpg', slug: 'soft-chocolate', name: 'Chocolate Baby' },
    {
      image: '/images/cake-raspberry-baby-chocolate.jpg',
      slug: 'raspberry-baby',
      name: 'Raspberry Baby',
    },
    {
      image: '/images/cake-strawberry-fields.jpg',
      slug: 'strawberry-fields',
      name: 'Strawberry Fields',
    },
    {
      image: '/images/cake-raspberry-fields.jpg',
      slug: 'raspberry-fields',
      name: 'Raspberry Fields',
    },
    {
      image: '/images/cake-raspberry-love.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love',
    },
    {
      image: '/images/cake-strawberry-snow.jpg',
      slug: 'strawberry-snow',
      name: 'Strawberry Snow',
    },
    {
      image: '/images/cake-christmas-wreath.jpg',
      slug: 'christmas-wreath',
      name: 'Christmas Wreath',
    },
    {
      image: '/images/cake-cashmere-christmas.jpg',
      slug: 'cashmere-christmas',
      name: 'Cashmere Christmas',
    },
    {
      image: '/images/cake-matcha-christmas-tree.jpg',
      slug: 'matcha-christmas-tree',
      name: 'Matcha Christmas Tree',
    },
    {
      image: '/images/cake-spring-anthuriums.jpg',
      slug: 'spring-anthuriums',
      name: 'Spring Anthuriums',
    },
    { image: '/images/cake-orchids-cream.jpg', slug: 'pearl-princess', name: 'Pearl Princess' },
    {
      image: '/images/cake-black-orchids.jpg',
      slug: 'midnight-orchids',
      name: 'Midnight Orchids',
    },
    { image: '/images/cake-burgundy-figs.jpg', slug: 'burgundy-figs', name: 'Burgundy Figs' },
    { image: '/images/cake-pink-lily.jpg', slug: 'pink-lily', name: 'Pink Lily' },
    { image: '/images/cake-jellycat.jpg', slug: 'jellycat', name: 'Jellycat' },
    { image: '/images/cake-sweet-cherries.jpg', slug: 'sweet-cherries', name: 'Sweet Cherries' },
    { image: '/images/cake-ily.jpg', slug: 'ily', name: 'ILY' },
    { image: '/images/cake-vintage-love.jpg', slug: 'vintage-love', name: 'Vintage Love' },
    { image: '/images/cake-for-life.jpg', slug: 'for-life', name: 'For Life' },
    {
      image: '/images/cake-burgundy-bloom.jpg',
      slug: 'burgundy-bloom',
      name: 'Burgundy Blooms',
    },
    {
      image: '/images/cake-coquette-bows.jpg',
      slug: 'coquette-bows',
      name: 'Coquette Bows',
    },
    {
      image: '/images/cake-coquette-raspberry.jpg',
      slug: 'coquette-raspberry',
      name: 'Coquette Raspberry',
    },
    {
      image: '/images/cake-raspberry-cupcakes.jpg',
      slug: 'raspberry-cupcakes',
      name: 'Raspberry Cupcakes',
    },
    { image: '/images/cake-custom.jpg', slug: 'custom-cake', name: 'Custom Cake' },
    { image: '/images/cake-matchamisu.png', slug: 'matchamisu', name: 'Matchamisu' },
    { image: '/images/gallery-4.jpg', slug: 'tiramisu-cake', name: 'Tiramisu Cake' },
  ]

  const holidayCakes = [
    {
      image: '/images/holiday-gallery-1.jpg',
      slug: 'matcha-christmas-tree',
      name: 'Matcha Christmas Tree and Pearl Princess cakes',
    },
    {
      image: '/images/holiday-gallery-2.jpg',
      slug: 'raspberry-love',
      name: 'Raspberry Love and pearl cakes with candles',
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
        {gallery.slice(0, 4).map((item, index) => (
          <Link
            key={item.image}
            to={`/order/${item.slug}`}
            className={`pin pin-${index + 1} pin-link`}
            style={{ '--photo': `url(${item.image})` }}
            aria-label={`Order ${item.name}`}
          />
        ))}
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
