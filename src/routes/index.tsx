import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: SafariParkHotel,
})

// ─── DATA ────────────────────────────────────────────────────────────────────

const HERO_IMAGES = [
  'https://www.safaripark-hotel.com/assets/images/home/1693294267-slider10.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693292704-slider2.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693293006-slider3.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693294087-slider9.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693295487-slider13.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1691405073-slider12.jpg',
]

const ROOMS = [
  { id: 1, name: 'Deluxe Room', desc: 'Elegantly appointed rooms with garden or pool views, king bed, and refined African décor.', price: 18000, badge: 'best-value', badgeLabel: 'Best Value', img: 'https://www.safaripark-hotel.com/assets/images/rooms.jpg', type: 'deluxe' },
  { id: 2, name: 'Luxury Apartment', desc: 'Spacious self-contained apartment suites ideal for extended stays, with full living area.', price: 22000, badge: '', badgeLabel: '', img: 'https://www.safaripark-hotel.com/assets/images/home/1693293578-slider8.jpg', type: 'deluxe' },
  { id: 3, name: 'Junior Suite', desc: 'Generous suite with separate sitting area, luxury bath, and panoramic garden views.', price: 32000, badge: 'most-popular', badgeLabel: 'Most Popular', img: 'https://www.safaripark-hotel.com/assets/images/home/1693293006-slider3.jpg', type: 'suites' },
  { id: 4, name: 'Business Suite', desc: 'Tailored for the modern executive — dedicated workspace, in-room boardroom table, high-speed Wi-Fi.', price: 48000, badge: '', badgeLabel: '', img: 'https://www.safaripark-hotel.com/assets/images/home/1693295028-slider11.jpg', type: 'premium' },
  { id: 5, name: 'Executive Suite', desc: 'Opulent living with curated African art, butler service, private balcony, and premium amenities.', price: 72000, badge: 'most-popular', badgeLabel: 'Most Popular', img: 'https://www.safaripark-hotel.com/assets/images/homepagegallery/1695204527-rb1.jpg', type: 'suites' },
  { id: 6, name: 'Presidential Suite', desc: 'The pinnacle of luxury — a private oasis with three rooms, private pool access, and 24hr butler.', price: 150000, badge: 'exclusive', badgeLabel: 'Exclusive', img: 'https://www.safaripark-hotel.com/assets/images/homepagegallery/1695204528-rb2.jpg', type: 'premium' },
]

const EXPERIENCES = [
  { name: 'Safari Excursions', desc: 'Full-day game drives to Nairobi National Park and beyond.', icon: '🦒', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693296319-slider14%20(1).jpg' },
  { name: 'Health & Spa', desc: 'Award-winning treatments blending African botanicals and global wellness.', icon: '💆', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693295487-slider13.jpg' },
  { name: 'Safari Cats Show', desc: 'Exclusive big cat encounters curated for an unforgettable wild experience.', icon: '🐆', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693296301-slider15%20(1).jpg' },
  { name: 'Weddings & Events', desc: 'Magical outdoor and indoor venues for the most memorable celebrations.', icon: '💍', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693294087-slider9.jpg' },
  { name: 'Pool & Recreation', desc: 'Olympic pool, tennis, squash courts — active luxury at its finest.', icon: '🏊', bg: 'https://www.safaripark-hotel.com/assets/images/home.jpg' },
  { name: 'Photography Tours', desc: 'Guided golden-hour shoots across 64 acres of pristine grounds.', icon: '📷', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693293578-slider8.jpg' },
  { name: 'Poolside Bar', desc: 'Curated cocktails, fresh juices, and light bites in a tropical setting.', icon: '🍹', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693292704-slider2.jpg' },
  { name: 'Pastry & Gifts', desc: 'Artisan pastries, cakes, and curated African gift selections.', icon: '🎁', bg: 'https://www.safaripark-hotel.com/assets/images/home/1693295028-slider11.jpg' },
]

const GALLERY_IMAGES = [
  'https://www.safaripark-hotel.com/assets/images/home.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693294267-slider10.jpg',
  'https://www.safaripark-hotel.com/assets/images/home/1693294087-slider9.jpg',
  'https://www.safaripark-hotel.com/assets/images/homepagegallery/1695204527-rb1.jpg',
  'https://www.safaripark-hotel.com/assets/images/homepagegallery/1695204528-rb2.jpg',
]

const CHAT_RESPONSES: Record<string, string> = {
  rooms: 'We offer 203 exquisite rooms across 6 categories — from our Deluxe Rooms at KES 18,000/night to the prestigious Presidential Suite at KES 150,000/night. All rooms feature elegant African décor, premium amenities, and stunning views. Which category interests you?',
  casino: 'Our world-class casino features Blackjack, Roulette, Baccarat, Poker, Slots, and an exclusive VIP Lounge — all with live games running nightly. Dress code applies. Casino opens at 8 PM and closes at 4 AM.',
  dining: 'We boast 5 specialty restaurants: the legendary Nyama Choma Ranch, the elegant Café Maghreb (breakfast & all-day dining), the Cantonese Dragon Pearl, the Continental Poolside Grill, and our intimate Wine & Cheese Lounge.',
  spa: 'Our award-winning spa offers a full menu of African botanical treatments, deep-tissue massages, aromatherapy, couples packages, and a steam room. Advance booking recommended. Call +254 709 732 000 ext. 5.',
  safari: 'We offer guided half-day and full-day safaris to Nairobi National Park (only 15 minutes away), Amboseli day trips, and our exclusive on-property Safari Cats Show. Booking available at the concierge desk.',
  directions: 'Safari Park Hotel is located along Thika Road, Kasarani, Nairobi. From JKIA: take Mombasa Road, merge onto Ring Road, then Thika Road — approximately 25 minutes. From CBD: 8km north on Thika Road. Free shuttle from select points available.',
  default: "Welcome to Safari Park Hotel & Casino — An Oasis Where Africa Breathes Luxury. I'm your AI Concierge, here to assist with reservations, dining, spa, safaris, casino, events, and anything else. How may I serve you today?",
}

const CHAT_CHIPS = ['Rooms & Rates', 'Casino', 'Dining', 'Spa', 'Safari', 'Directions']

const ROOM_PRICES: Record<string, number> = {
  'Deluxe Room': 18000,
  'Luxury Apartment': 22000,
  'Junior Suite': 32000,
  'Business Suite': 48000,
  'Executive Suite': 72000,
  'Presidential Suite': 150000,
}

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf: number
    const startTime = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(ease * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, start])
  return value
}

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let ringX = 0, ringY = 0
    const move = (e: MouseEvent) => {
      if (dotRef.current) { dotRef.current.style.left = e.clientX + 'px'; dotRef.current.style.top = e.clientY + 'px' }
      const dx = e.clientX - ringX; const dy = e.clientY - ringY
      ringX += dx * 0.12; ringY += dy * 0.12
      if (ringRef.current) { ringRef.current.style.left = ringX + 'px'; ringRef.current.style.top = ringY + 'px' }
    }
    let raf: number
    const animate = () => { raf = requestAnimationFrame(animate) }
    animate()
    window.addEventListener('mousemove', move)
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])
  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  )
}

function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 2800)
    return () => clearTimeout(timer)
  }, [onDone])
  return (
    <div id="site-loader">
      <p className="loader-subtitle">Kasarani, Nairobi · Est. 1974</p>
      <h1 className="loader-title">Safari Park Hotel<br /><em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>&amp; Casino</em></h1>
      <div className="loader-bar-wrap"><div className="loader-bar" /></div>
      <p className="loader-subtitle" style={{ marginTop: 8 }}>An Oasis Where Africa Breathes Luxury</p>
    </div>
  )
}

function Nav({ onBookNow }: { onBookNow: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false) }
  return (
    <>
      <nav id="main-nav" className={scrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Safari Park Hotel
          <span>& Casino · Nairobi</span>
        </a>
        <ul className="nav-links">
          {[['rooms','Rooms'],['experiences','Experiences'],['dining','Dining'],['casino','Casino'],['offers','Offers'],['contact','Contact']].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>{label}</a></li>
          ))}
        </ul>
        <button className="btn-book-nav" onClick={onBookNow}>Book Now</button>
        <button className="nav-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button className="nav-mobile-btn" style={{ position: 'absolute', top: 24, right: 20, transform: 'rotate(45deg)' }} onClick={() => setMobileOpen(false)} aria-label="Close"><span style={{ position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)' }} /><span style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%) rotate(90deg)' }} /></button>
        {[['rooms','Rooms & Suites'],['experiences','Experiences'],['dining','Dining'],['casino','Casino'],['gallery','Gallery'],['offers','Special Offers'],['contact','Contact']].map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>{label}</a>
        ))}
        <button className="btn-book-nav" onClick={() => { onBookNow(); setMobileOpen(false) }}>Book Now</button>
      </div>
    </>
  )
}

function Hero({ onBookNow }: { onBookNow: () => void }) {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const goTo = useCallback((idx: number) => {
    setPrev(active)
    setActive(idx)
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActive(a => { setPrev(a); return (a + 1) % HERO_IMAGES.length })
    }, 6000)
  }, [active])
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive(a => { setPrev(a); return (a + 1) % HERO_IMAGES.length })
    }, 6000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])
  return (
    <section id="hero">
      {HERO_IMAGES.map((src, i) => (
        <div key={i} className={`hero-slide ${i === active ? 'active' : i === prev ? 'prev' : ''}`} style={{ backgroundImage: `url(${src})` }} />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-est">Est. 1974 · 5-Star · Kasarani, Nairobi</p>
        <h1 className="hero-title">Safari Park Hotel<br />&amp; <em>Casino</em></h1>
        <p className="hero-tagline">"An Oasis Where Africa Breathes Luxury"</p>
        <div className="hero-ctas">
          <button className="btn-primary" onClick={onBookNow}>Reserve Your Stay</button>
          <a href="#experiences" className="btn-ghost" onClick={e => { e.preventDefault(); document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' }) }}>Explore the Estate</a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
      <div className="hero-dots">
        {HERO_IMAGES.map((_, i) => (
          <button key={i} className={`hero-dot ${i === active ? 'active' : ''}`} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </section>
  )
}

function AwardsBar() {
  return (
    <div className="awards-bar">
      {[
        { icon: '⭐', text: '5-Star Rated' },
        { icon: '🏆', text: 'TripAdvisor Excellence' },
        { icon: '📱', text: 'M-Pesa Accepted' },
        { icon: '🌍', text: '50 Years of Heritage' },
        { icon: '🌿', text: '64 Acres of Grounds' },
        { icon: '🎰', text: 'World-Class Casino' },
        { icon: '🍽️', text: '5 Specialty Restaurants' },
      ].map(a => (
        <div key={a.text} className="award-item">
          <span className="award-icon">{a.icon}</span>
          <span>{a.text}</span>
        </div>
      ))}
    </div>
  )
}

function BookingEngine({ onBookNow }: { onBookNow: (data?: { checkin?: string; checkout?: string; guests?: string; roomType?: string }) => void }) {
  const [form, setForm] = useState({ checkin: '', checkout: '', guests: '2', roomType: '', promo: '' })
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))
  const today = new Date().toISOString().split('T')[0]
  return (
    <div className="booking-engine">
      <div className="booking-field">
        <label>Check-In</label>
        <input type="date" min={today} value={form.checkin} onChange={e => set('checkin', e.target.value)} />
      </div>
      <div className="booking-field">
        <label>Check-Out</label>
        <input type="date" min={form.checkin || today} value={form.checkout} onChange={e => set('checkout', e.target.value)} />
      </div>
      <div className="booking-field">
        <label>Guests</label>
        <select value={form.guests} onChange={e => set('guests', e.target.value)}>
          {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
        </select>
      </div>
      <div className="booking-field">
        <label>Room Type</label>
        <select value={form.roomType} onChange={e => set('roomType', e.target.value)}>
          <option value="">Any Room</option>
          {Object.keys(ROOM_PRICES).map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div className="booking-field">
        <label>Promo Code</label>
        <input type="text" placeholder="Enter code" value={form.promo} onChange={e => set('promo', e.target.value)} />
      </div>
      <button className="btn-check-availability" onClick={() => onBookNow(form)}>Check Availability</button>
    </div>
  )
}

function IntroSplit() {
  return (
    <section className="intro-split">
      <div className="intro-split-text reveal-left">
        <p className="section-label">Our Story</p>
        <h2 className="section-title">Where <em>African Grandeur</em><br />Meets Timeless Elegance</h2>
        <div className="gold-divider" />
        <p className="section-body">
          Since 1974, Safari Park Hotel &amp; Casino has stood as Nairobi's premier destination for discerning travellers, diplomats, and heads of state. Nestled on 64 pristine acres in Kasarani, our estate is a world unto itself — where the calls of African wildlife drift through manicured gardens, and five-star service is simply the beginning.
        </p>
        <p className="section-body" style={{ marginTop: 16 }}>
          From award-winning cuisine at the legendary Nyama Choma Ranch to a world-class casino, a healing spa, and the famous Safari Cats Show, every moment here is crafted to exceed expectation. This is not just a hotel. It is an experience that stays with you.
        </p>
        <div style={{ marginTop: 32, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <a href="#rooms" className="btn-primary" style={{ textDecoration: 'none' }} onClick={e => { e.preventDefault(); document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' }) }}>Explore Rooms</a>
          <a href="tel:+254709732000" className="btn-ghost" style={{ textDecoration: 'none' }}>+254 709 732 000</a>
        </div>
      </div>
      <div className="intro-split-image reveal-right">
        <img src="https://www.safaripark-hotel.com/assets/images/home/1693296319-slider14%20(1).jpg" alt="Safari Park Hotel grounds" loading="lazy" />
        <div className="years-badge">
          <span className="num">50</span>
          <span className="text">Years of<br />Excellence</span>
        </div>
      </div>
    </section>
  )
}

function StatItem({ target, suffix, label }: { target: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const value = useCountUp(target, 2000, started)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{value}{suffix && <span className="stat-suffix">{suffix}</span>}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

function StatsRow() {
  return (
    <div className="stats-row">
      <StatItem target={203} label="Rooms & Suites" />
      <StatItem target={64} label="Acres of Grounds" />
      <StatItem target={5} label="Specialty Restaurants" />
      <StatItem target={20} suffix="+" label="Conference Rooms" />
      <StatItem target={50} label="Years of Heritage" />
    </div>
  )
}

function RoomsSection({ onBookNow }: { onBookNow: (roomType?: string) => void }) {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? ROOMS : ROOMS.filter(r => r.type === filter)
  return (
    <section id="rooms" className="rooms-section">
      <div className="reveal">
        <p className="section-label">Accommodation</p>
        <h2 className="section-title">Rooms <em>&amp; Suites</em></h2>
        <div className="gold-divider" />
        <p className="section-body">203 exquisitely appointed rooms and suites, each a sanctuary of African luxury.</p>
      </div>
      <div className="filter-tabs reveal" style={{ marginTop: 32 }}>
        {[['all','All'],['deluxe','Deluxe'],['suites','Suites'],['premium','Premium']].map(([v, l]) => (
          <button key={v} className={`filter-tab ${filter === v ? 'active' : ''}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>
      <div className="rooms-grid">
        {filtered.map((room, i) => (
          <div key={room.id} className="room-card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="room-card-image">
              <img src={room.img} alt={room.name} loading="lazy" />
              {room.badge && <div className={`room-badge ${room.badge}`}>{room.badgeLabel}</div>}
            </div>
            <div className="room-card-body">
              <h3 className="room-card-name">{room.name}</h3>
              <p className="room-card-desc">{room.desc}</p>
              <div className="room-card-footer">
                <div className="room-price">
                  <span className="amount">KES {room.price.toLocaleString()}</span>
                  <span className="period"> / night</span>
                </div>
                <button className="btn-room-book" onClick={() => onBookNow(room.name)}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ExperiencesSection() {
  return (
    <section id="experiences" className="experiences-section">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label" style={{ color: 'var(--gold)' }}>Curated Experiences</p>
        <h2 className="section-title section-title--light">Beyond <em>Ordinary</em></h2>
        <div className="gold-divider" style={{ margin: '20px auto' }} />
        <p className="section-body section-body--light" style={{ margin: '0 auto' }}>
          A world of discovery awaits across 64 immersive acres.
        </p>
      </div>
      <div className="experiences-grid">
        {EXPERIENCES.map((exp, i) => (
          <div key={exp.name} className="experience-tile reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <div className="experience-tile-bg" style={{ backgroundImage: `url(${exp.bg})` }} />
            <div className="experience-tile-overlay">
              <div className="experience-icon">{exp.icon}</div>
              <h3 className="experience-name">{exp.name}</h3>
              <p className="experience-desc">{exp.desc}</p>
              <p className="experience-arrow">Discover →</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function DiningSection() {
  return (
    <section id="dining" className="dining-section">
      <div className="reveal">
        <p className="section-label">Culinary Excellence</p>
        <h2 className="section-title">A Journey Through <em>Flavour</em></h2>
        <div className="gold-divider" />
      </div>
      <div className="dining-grid">
        <div className="dining-image reveal-left">
          <img src="https://www.safaripark-hotel.com/assets/images/home/1693295487-slider13.jpg" alt="Nyama Choma Ranch" loading="lazy" />
          <div className="dining-image-label">Nyama Choma Ranch</div>
        </div>
        <div className="restaurant-list reveal-right">
          {[
            { name: 'Nyama Choma Ranch', cuisine: 'African Grill & Barbecue', hours: 'Daily 12:00 PM – 11:00 PM', desc: 'Nairobi\'s most iconic dining experience.' },
            { name: 'Café Maghreb', cuisine: 'International All-Day Dining', hours: 'Daily 6:30 AM – 10:30 PM', desc: 'From breakfast to dinner, a world of flavours.' },
            { name: 'Dragon Pearl', cuisine: 'Cantonese & Pan-Asian', hours: 'Tue – Sun 12:00 PM – 3 PM & 6:30 PM – 11 PM', desc: 'Authentic Cantonese cuisine in an elegant setting.' },
            { name: 'Poolside Grill', cuisine: 'Continental & Grills', hours: 'Daily 9:00 AM – 8:00 PM', desc: 'Light bites and refreshments by the pool.' },
            { name: 'Wine & Cheese Lounge', cuisine: 'Fine Wines & Artisan Cheese', hours: 'Daily 4:00 PM – Midnight', desc: 'A curated selection of international wines.' },
          ].map(r => (
            <div key={r.name} className="restaurant-item">
              <h4 className="restaurant-name">{r.name}</h4>
              <p className="restaurant-cuisine"><span className="restaurant-dot" />{r.cuisine}</p>
              <p className="restaurant-hours">{r.desc} · {r.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CasinoSection() {
  const games = [
    { name: 'Blackjack', icon: '🃏' },
    { name: 'Roulette', icon: '🎡' },
    { name: 'Baccarat', icon: '🎴' },
    { name: 'Slots', icon: '🎰' },
    { name: 'Poker', icon: '♠️' },
    { name: 'VIP Lounge', icon: '👑' },
  ]
  return (
    <section id="casino" className="casino-section">
      <div className="casino-bg" />
      <div className="casino-overlay" />
      <div className="casino-content reveal-left">
        <p className="section-label">Entertainment</p>
        <h2 className="section-title section-title--light">The <em>Casino</em> Experience</h2>
        <div className="gold-divider" />
        <p className="section-body section-body--light">
          Enter a world of refined thrill. Our internationally acclaimed casino offers Nairobi's most sophisticated gaming floor — where fortunes turn and memories are made. Live tables, exclusive VIP rooms, and a curated selection of games await.
        </p>
        <p className="section-body section-body--light" style={{ marginTop: 16 }}>
          Open nightly 8 PM – 4 AM. Smart casual dress code. 18+ only. Free entry for hotel guests.
        </p>
        <div style={{ marginTop: 32 }}>
          <a href="tel:+254709732000" className="btn-primary" style={{ textDecoration: 'none' }}>Reserve a Table</a>
        </div>
      </div>
      <div className="casino-games reveal-right">
        {games.map(g => (
          <div key={g.name} className="game-card">
            <div className="game-icon">{g.icon}</div>
            <h4 className="game-name">{g.name}</h4>
            <div className="live-dot">Live</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null)
  return (
    <section id="gallery" className="gallery-section">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label" style={{ color: 'var(--gold)' }}>Gallery</p>
        <h2 className="section-title section-title--light">A Visual <em>Journey</em></h2>
        <div className="gold-divider" style={{ margin: '20px auto' }} />
      </div>
      <div className="gallery-mosaic reveal">
        {GALLERY_IMAGES.map((src, i) => (
          <div key={i} className="gallery-item" onClick={() => setLightbox(src)}>
            <img src={src} alt={`Safari Park Hotel ${i + 1}`} loading="lazy" />
            <div className="gallery-item-overlay">
              <span className="gallery-zoom">⊕</span>
            </div>
          </div>
        ))}
      </div>
      <div className={`lightbox ${lightbox ? 'open' : ''}`} onClick={() => setLightbox(null)}>
        {lightbox && <img src={lightbox} alt="Gallery" />}
        <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
      </div>
    </section>
  )
}

function OffersSection({ onBookNow }: { onBookNow: () => void }) {
  const offers = [
    { name: 'Honeymoon Escape', save: 'Save 20%', desc: 'A romantic retreat crafted for two — private dining, couples spa, and a rose-petal turndown. Minimum 2 nights.', price: 'From KES 57,600/night', img: 'https://www.safaripark-hotel.com/assets/images/homepagegallery/1695204528-rb2.jpg' },
    { name: 'Safari & Stay', save: 'Save 25%', desc: 'Game drives, on-property Safari Cats Show, full breakfast, and airport transfers included.', price: 'From KES 67,500/night', img: 'https://www.safaripark-hotel.com/assets/images/home/1693296319-slider14%20(1).jpg' },
    { name: 'Conference & Stay', save: 'Save 15%', desc: 'Day delegate package with meeting room, AV, coffee breaks, lunch, and overnight accommodation.', price: 'From KES 40,800/night', img: 'https://www.safaripark-hotel.com/assets/images/home/1693294087-slider9.jpg' },
  ]
  return (
    <section id="offers" className="offers-section">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label">Exclusive Packages</p>
        <h2 className="section-title">Special <em>Offers</em></h2>
        <div className="gold-divider" style={{ margin: '20px auto' }} />
        <p className="section-body" style={{ margin: '0 auto' }}>Curated packages for every occasion, crafted to deliver extraordinary value.</p>
      </div>
      <div className="offers-grid">
        {offers.map((o, i) => (
          <div key={o.name} className="offer-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="offer-card-img">
              <img src={o.img} alt={o.name} loading="lazy" />
              <div className="offer-save">{o.save}</div>
            </div>
            <div className="offer-card-body">
              <h3 className="offer-name">{o.name}</h3>
              <p className="offer-desc">{o.desc}</p>
              <p className="offer-price">{o.price}</p>
              <button className="btn-offer" onClick={onBookNow}>Book Package</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ReviewsSection() {
  const reviews = [
    { quote: 'An oasis in the middle of a chaotic city! Grounds are beautiful, saw monkeys wandering. The spa massage was absolutely awesome.', author: 'S. Davis', origin: 'USA' },
    { quote: 'Nyama Choma Ranch atmosphere was electric. Our waiter Elijah was charming and incredibly attentive. True five-star service throughout.', author: 'M. Kamau', origin: 'Nairobi' },
    { quote: 'Property meticulously maintained. A gorgeous retreat in the heart of Nairobi. The food and service are simply incredible.', author: 'J. Thompson', origin: 'London, UK' },
  ]
  const platforms = [
    { name: 'Booking.com', score: '9.4' },
    { name: 'TripAdvisor', score: '4.8' },
    { name: 'Google', score: '4.9' },
    { name: 'Expedia', score: '9.6' },
  ]
  return (
    <section className="reviews-section">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label" style={{ color: 'var(--gold)' }}>Guest Reviews</p>
        <h2 className="section-title section-title--light">What Our <em>Guests</em> Say</h2>
        <div className="gold-divider" style={{ margin: '20px auto' }} />
      </div>
      <div className="reviews-grid reveal" style={{ marginTop: 48 }}>
        {reviews.map(r => (
          <div key={r.author} className="review-card">
            <div className="review-quote-mark">"</div>
            <div className="review-stars">★★★★★</div>
            <p className="review-quote">"{r.quote}"</p>
            <p className="review-author">— {r.author}, {r.origin}</p>
          </div>
        ))}
      </div>
      <div className="platform-scores reveal" style={{ marginTop: 48 }}>
        {platforms.map(p => (
          <div key={p.name} className="platform-score">
            <div className="platform-score-num">{p.score}</div>
            <div className="platform-score-name">{p.name}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return (
    <section className="newsletter-section">
      <div className="reveal">
        <p className="section-label" style={{ color: 'var(--gold)' }}>Stay Inspired</p>
        <h2 className="section-title section-title--light" style={{ textAlign: 'center' }}>Join the <em>Inner Circle</em></h2>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.1rem', color: 'rgba(250,247,241,0.65)', textAlign: 'center', maxWidth: 480, margin: '12px auto 0' }}>
          Members receive exclusive rates, early access to special packages, and curated experiences.
        </p>
        {submitted ? (
          <p style={{ textAlign: 'center', color: 'var(--gold)', marginTop: 32, fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontStyle: 'italic' }}>
            Welcome to the circle. Asante sana.
          </p>
        ) : (
          <>
            <form className="newsletter-form" onSubmit={e => { e.preventDefault(); if (email) setSubmitted(true) }}>
              <input type="email" className="newsletter-input" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} required />
              <button type="submit" className="btn-subscribe">Subscribe</button>
            </form>
            <p className="newsletter-benefit">✦ Members save up to 30% on direct bookings</p>
          </>
        )}
      </div>
    </section>
  )
}

function LocationSection() {
  return (
    <section className="location-section">
      <div className="reveal">
        <p className="section-label">Find Us</p>
        <h2 className="section-title">Location <em>&amp; Directions</em></h2>
        <div className="gold-divider" />
      </div>
      <div className="location-grid">
        <div className="location-info reveal-left">
          <div className="location-item">
            <div className="location-item-icon">📍</div>
            <div className="location-item-text">
              <h4>Address</h4>
              <p>Kasarani, Off Thika Road<br />P.O. Box 45038-00100<br />Nairobi, Kenya</p>
            </div>
          </div>
          <div className="location-item">
            <div className="location-item-icon">📞</div>
            <div className="location-item-text">
              <h4>Phone</h4>
              <p><a href="tel:+254709732000">+254 709 732 000</a></p>
            </div>
          </div>
          <div className="location-distances">
            {[
              { place: 'Jomo Kenyatta Airport (JKIA)', dist: '25 min' },
              { place: 'Nairobi CBD', dist: '8 km' },
              { place: 'Nairobi National Park', dist: '15 min' },
              { place: 'Wilson Airport', dist: '20 min' },
              { place: 'Westgate Mall', dist: '10 min' },
              { place: 'UN Gigiri Campus', dist: '12 min' },
            ].map(d => (
              <div key={d.place} className="distance-item">
                <div className="place">{d.place}</div>
                <div className="dist">{d.dist}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="map-container reveal-right">
          <img
            src="https://www.safaripark-hotel.com/assets/images/home.jpg"
            alt="Safari Park Hotel location map"
            loading="lazy"
            style={{ filter: 'saturate(0.85) brightness(0.9)' }}
          />
          <div className="map-pin">
            <div className="map-pin-dot" />
            <div className="map-pin-ring" />
            <div className="map-label">Safari Park Hotel</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(`*Enquiry from ${form.name}*\nEmail: ${form.email}\nPhone: ${form.phone}\nType: ${form.type}\n\n${form.message}`)
    window.open(`https://wa.me/254709732000?text=${msg}`, '_blank')
    setSent(true)
  }
  return (
    <section id="contact" className="contact-section">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p className="section-label" style={{ color: 'var(--gold)' }}>Get in Touch</p>
        <h2 className="section-title section-title--light">Contact <em>Us</em></h2>
        <div className="gold-divider" style={{ margin: '20px auto' }} />
      </div>
      <div className="contact-grid">
        <div className="contact-details reveal-left">
          {[
            { icon: '📞', title: 'Telephone', lines: ['+254 709 732 000'] },
            { icon: '📧', title: 'Sales', lines: ['sales@safariparkhotel.co.ke'] },
            { icon: '🛎️', title: 'Reservations', lines: ['reservations@safariparkhotel.co.ke'] },
            { icon: '📍', title: 'Address', lines: ['Kasarani, Off Thika Road', 'P.O. Box 45038-00100, Nairobi'] },
          ].map(item => (
            <div key={item.title} className="contact-detail-item">
              <div className="contact-detail-icon">{item.icon}</div>
              <div className="contact-detail-text">
                <h4>{item.title}</h4>
                {item.lines.map(l => <a key={l} href={l.includes('@') ? `mailto:${l}` : l.includes('+') ? `tel:${l.replace(/\s/g,'')}` : '#'}>{l}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="reveal-right">
          {sent ? (
            <div style={{ padding: 40, textAlign: 'center', background: 'rgba(200,164,94,0.06)', border: '1px solid rgba(200,164,94,0.2)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--gold)', fontStyle: 'italic' }}>Asante! Your enquiry has been sent.</p>
              <p style={{ color: 'rgba(250,247,241,0.6)', fontSize: '0.9rem', marginTop: 12 }}>Our team will respond within 24 hours.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your name" required value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input type="email" placeholder="your@email.com" required value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Phone</label>
                  <input type="tel" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Enquiry Type</label>
                  <select value={form.type} onChange={e => set('type', e.target.value)} required>
                    <option value="">Select type</option>
                    <option>Room Reservation</option>
                    <option>Wedding & Events</option>
                    <option>Conference & Meetings</option>
                    <option>Dining Reservation</option>
                    <option>Spa Booking</option>
                    <option>Casino Enquiry</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea rows={4} placeholder="Tell us how we may assist you…" value={form.message} onChange={e => set('message', e.target.value)} required />
              </div>
              <button type="submit" className="btn-submit">Send Enquiry</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <h2 className="footer-logo">Safari Park Hotel<span>& Casino · Nairobi</span></h2>
          <p className="footer-tagline">"An Oasis Where Africa Breathes Luxury"</p>
          <p style={{ fontSize: '0.78rem', color: 'rgba(250,247,241,0.35)', marginBottom: 16 }}>Kasarani, Off Thika Road · Est. 1974</p>
          <div className="footer-socials">
            {[
              { label: 'Facebook', href: '#', icon: 'f' },
              { label: 'Instagram', href: '#', icon: '◎' },
              { label: 'Twitter', href: '#', icon: '𝕏' },
              { label: 'LinkedIn', href: '#', icon: 'in' },
              { label: 'YouTube', href: '#', icon: '▶' },
            ].map(s => (
              <a key={s.label} href={s.href} className="social-link" aria-label={s.label}>{s.icon}</a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Stay</h4>
          <ul>
            {['Deluxe Rooms', 'Junior Suites', 'Business Suites', 'Executive Suites', 'Presidential Suite', 'Luxury Apartments'].map(l => <li key={l}><a href="#rooms">{l}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Experience</h4>
          <ul>
            {['Dining', 'The Casino', 'Spa & Wellness', 'Safari Excursions', 'Weddings & Events', 'Conferences'].map(l => <li key={l}><a href="#experiences">{l}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            {['About Us', 'Special Offers', 'Gallery', 'Contact Us', 'Book Direct'].map(l => <li key={l}><a href="#">{l}</a></li>)}
          </ul>
          <div style={{ marginTop: 24 }}>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, marginBottom: 10 }}>Book Direct</p>
            <a href="https://book.nightsbridge.com/14655" target="_blank" rel="noopener noreferrer" className="btn-book-nav" style={{ display: 'inline-block', textDecoration: 'none', padding: '8px 18px', fontSize: '0.68rem' }}>NightsBridge ↗</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© {new Date().getFullYear()} Safari Park Hotel &amp; Casino. All rights reserved. · Kasarani, Nairobi, Kenya</p>
        <p className="footer-copy">Designed with ♦ in Africa</p>
      </div>
    </footer>
  )
}

function AIConcierge() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: CHAT_RESPONSES.default }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesRef = useRef<HTMLDivElement>(null)
  const respond = useCallback((text: string) => {
    setTyping(true)
    const lower = text.toLowerCase()
    let response = CHAT_RESPONSES.default
    if (lower.includes('room') || lower.includes('suite') || lower.includes('book') || lower.includes('rate') || lower.includes('price')) response = CHAT_RESPONSES.rooms
    else if (lower.includes('casino') || lower.includes('poker') || lower.includes('roulette') || lower.includes('blackjack')) response = CHAT_RESPONSES.casino
    else if (lower.includes('din') || lower.includes('food') || lower.includes('restaurant') || lower.includes('eat') || lower.includes('nyama')) response = CHAT_RESPONSES.dining
    else if (lower.includes('spa') || lower.includes('massage') || lower.includes('wellness') || lower.includes('relax')) response = CHAT_RESPONSES.spa
    else if (lower.includes('safari') || lower.includes('game') || lower.includes('wildlife') || lower.includes('park')) response = CHAT_RESPONSES.safari
    else if (lower.includes('direction') || lower.includes('location') || lower.includes('how to') || lower.includes('where')) response = CHAT_RESPONSES.directions
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { role: 'bot', text: response }])
    }, 1400)
  }, [])
  const send = () => {
    const text = input.trim()
    if (!text) return
    setMessages(m => [...m, { role: 'user', text }])
    setInput('')
    respond(text)
  }
  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight
  }, [messages, typing])
  return (
    <>
      <div className={`chat-panel ${open ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-avatar">🌿</div>
          <div className="chat-header-info">
            <h4>AI Concierge</h4>
            <p>Safari Park Hotel · Online</p>
          </div>
          <span className="chat-badge">Claude AI</span>
        </div>
        <div className="chat-messages" ref={messagesRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role}`}>{m.text}</div>
          ))}
          {typing && (
            <div className="typing-indicator">
              <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
            </div>
          )}
        </div>
        <div className="chat-chips">
          {CHAT_CHIPS.map(chip => (
            <button key={chip} className="chat-chip" onClick={() => { setMessages(m => [...m, { role: 'user', text: chip }]); respond(chip) }}>{chip}</button>
          ))}
        </div>
        <div className="chat-input-row">
          <input
            className="chat-input"
            placeholder="Ask anything…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className="chat-send" onClick={send}>→</button>
        </div>
      </div>
      <button className="chat-toggle" onClick={() => setOpen(o => !o)} aria-label="AI Concierge">
        {open ? '✕' : '💬'}
      </button>
    </>
  )
}

function BookingModal({ open, onClose, preselectedRoom }: { open: boolean; onClose: () => void; preselectedRoom?: string }) {
  const [step, setStep] = useState(1)
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({ checkin: '', checkout: '', guests: '2', roomType: preselectedRoom || 'Deluxe Room' })
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))
  useEffect(() => { if (preselectedRoom) setForm(f => ({ ...f, roomType: preselectedRoom })) }, [preselectedRoom])
  useEffect(() => { if (!open) { setStep(1) } }, [open])

  const nights = (() => {
    if (!form.checkin || !form.checkout) return 1
    const diff = (new Date(form.checkout).getTime() - new Date(form.checkin).getTime()) / 86400000
    return Math.max(1, Math.round(diff))
  })()
  const basePrice = ROOM_PRICES[form.roomType] || 18000
  const subtotal = basePrice * nights
  const vat = Math.round(subtotal * 0.16)
  const total = subtotal + vat

  const waText = encodeURIComponent(`Hello Safari Park Hotel! I'd like to book:\n\n🏨 Room: ${form.roomType}\n📅 Check-in: ${form.checkin || 'TBD'}\n📅 Check-out: ${form.checkout || 'TBD'}\n👥 Guests: ${form.guests}\n💰 Estimated Total: KES ${total.toLocaleString()} (incl. 16% VAT)\n\nPlease confirm availability.`)

  if (!open) return null
  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="modal-header">
          <h3>{step === 1 ? 'Book Your Stay' : 'Confirm Reservation'}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {step === 1 ? (
            <div className="modal-step">
              <div className="modal-row">
                <div className="modal-field">
                  <label>Check-In Date</label>
                  <input type="date" min={today} value={form.checkin} onChange={e => set('checkin', e.target.value)} />
                </div>
                <div className="modal-field">
                  <label>Check-Out Date</label>
                  <input type="date" min={form.checkin || today} value={form.checkout} onChange={e => set('checkout', e.target.value)} />
                </div>
              </div>
              <div className="modal-row">
                <div className="modal-field">
                  <label>Guests</label>
                  <select value={form.guests} onChange={e => set('guests', e.target.value)}>
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                  </select>
                </div>
                <div className="modal-field">
                  <label>Room Type</label>
                  <select value={form.roomType} onChange={e => set('roomType', e.target.value)}>
                    {Object.keys(ROOM_PRICES).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="price-summary">
                <div className="price-row"><span>Rate</span><span>KES {basePrice.toLocaleString()}/night</span></div>
                <div className="price-row"><span>Nights</span><span>{nights}</span></div>
                <div className="price-row"><span>Subtotal</span><span>KES {subtotal.toLocaleString()}</span></div>
                <div className="price-row"><span>VAT (16%)</span><span>KES {vat.toLocaleString()}</span></div>
                <div className="price-total"><span>Total Estimate</span><span>KES {total.toLocaleString()}</span></div>
              </div>
              <button className="btn-nb-book" onClick={() => setStep(2)}>Continue →</button>
            </div>
          ) : (
            <div className="modal-step">
              <div style={{ padding: '16px 0' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--cream)', marginBottom: 4 }}><strong style={{ color: 'var(--gold)' }}>{form.roomType}</strong></p>
                <p style={{ fontSize: '0.82rem', color: 'rgba(250,247,241,0.6)' }}>{form.checkin || 'TBD'} → {form.checkout || 'TBD'} · {form.guests} Guest(s)</p>
              </div>
              <div className="price-summary">
                <div className="price-total"><span>Total (incl. VAT)</span><span>KES {total.toLocaleString()}</span></div>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'rgba(250,247,241,0.45)', textAlign: 'center', margin: '4px 0 8px' }}>Choose your preferred booking channel:</p>
              <div className="modal-actions">
                <a href={`https://wa.me/254709732000?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-book">📱 Book via WhatsApp</a>
                <a href="https://book.nightsbridge.com/14655" target="_blank" rel="noopener noreferrer" className="btn-nb-book">🌐 Book via NightsBridge</a>
                <a href="tel:+254709732000" className="btn-phone-book">📞 Call Reservations</a>
              </div>
              <button style={{ background: 'none', border: 'none', color: 'rgba(250,247,241,0.4)', fontSize: '0.75rem', cursor: 'pointer', marginTop: 8, fontFamily: 'var(--font-sans)' }} onClick={() => setStep(1)}>← Back</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CookieBanner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const accepted = localStorage.getItem('sph-cookies')
    if (!accepted) setTimeout(() => setVisible(true), 3500)
  }, [])
  const accept = () => { localStorage.setItem('sph-cookies', '1'); setVisible(false) }
  const decline = () => setVisible(false)
  return (
    <div className={`cookie-banner ${!visible ? 'hidden' : ''}`}>
      <p className="cookie-text">
        We use cookies to enhance your experience on our site, analyse traffic, and personalise content. By continuing, you agree to our <a href="#">Cookie Policy</a>. Your privacy matters to us.
      </p>
      <div className="cookie-actions">
        <button className="btn-accept-cookies" onClick={accept}>Accept All</button>
        <button className="btn-decline-cookies" onClick={decline}>Decline</button>
      </div>
    </div>
  )
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

function SafariParkHotel() {
  const [loaded, setLoaded] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [preselectedRoom, setPreselectedRoom] = useState<string | undefined>()
  const [bookingData, setBookingData] = useState<Record<string, string>>({})

  useScrollReveal()

  const openBooking = useCallback((data?: { checkin?: string; checkout?: string; guests?: string; roomType?: string } | string) => {
    if (typeof data === 'string') {
      setPreselectedRoom(data)
    } else if (data?.roomType) {
      setPreselectedRoom(data.roomType)
      setBookingData(data as Record<string, string>)
    } else {
      setPreselectedRoom(undefined)
    }
    setModalOpen(true)
  }, [])

  return (
    <>
      <Cursor />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Nav onBookNow={() => openBooking()} />
      <Hero onBookNow={() => openBooking()} />
      <AwardsBar />
      <BookingEngine onBookNow={openBooking} />
      <IntroSplit />
      <StatsRow />
      <RoomsSection onBookNow={openBooking} />
      <ExperiencesSection />
      <DiningSection />
      <CasinoSection />
      <GallerySection />
      <OffersSection onBookNow={() => openBooking()} />
      <ReviewsSection />
      <NewsletterSection />
      <LocationSection />
      <ContactSection />
      <Footer />
      <a href="https://wa.me/254709732000" target="_blank" rel="noopener noreferrer" className="whatsapp-btn" aria-label="WhatsApp">💬</a>
      <AIConcierge />
      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} preselectedRoom={preselectedRoom} />
      <CookieBanner />
    </>
  )
}
