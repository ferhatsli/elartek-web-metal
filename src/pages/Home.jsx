import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { homeServices, imageSizes, whyUs } from '../data/site'
import Icon from '../components/Icon'

// The "Bilgi Alın" button is baked into each slide's artwork. `ctaBox` is that button's
// position in the source media as fractions of its width/height: [left, top, width, height].
const slides = [
  {
    type: 'video',
    src: '/assets/video/hero-laser.mp4',
    mobileSrc: '/assets/video/hero-laser-mobile.mp4',
    poster: '/assets/images/hero-laser-poster.webp',
    cta: { to: '/lazer-kesim', label: 'Lazer kesim hakkında bilgi alın' },
    ctaBox: [0.0406, 0.5958, 0.1667, 0.0677],
  },
  {
    type: 'image',
    src: '/assets/images/hero-welding.webp',
    alt: 'Metal parça üzerinde kaynak işlemi',
    cta: { to: '/kaynak', label: 'Kaynak hizmetleri hakkında bilgi alın' },
    ctaBox: [0.051, 0.674, 0.1672, 0.0677],
  },
  {
    type: 'image',
    src: '/assets/images/hero-bending.webp',
    alt: 'CNC abkant pres ile sac büküm',
    cta: { to: '/sac-kesim-bukum', label: 'Abkant büküm hakkında bilgi alın' },
    ctaBox: [0.051, 0.674, 0.1672, 0.0677],
  },
]

// All slide media share a 2:1 aspect ratio (1920x960).
const MEDIA_ASPECT = 2

// Maps a box given in media fractions onto the hero, following object-fit: cover and the
// media's computed object-position, so the link sits exactly on the baked-in button.
function useCoverBox(heroRef) {
  const [frame, setFrame] = useState(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const measure = () => {
      const width = hero.clientWidth
      const height = hero.clientHeight
      const media = hero.querySelector('.hero__media')
      const [posX = '50%', posY = '50%'] = media ? getComputedStyle(media).objectPosition.split(' ') : []
      const scale = Math.max(width / MEDIA_ASPECT, height)
      const mediaWidth = scale * MEDIA_ASPECT
      const mediaHeight = scale
      setFrame({
        width: mediaWidth,
        height: mediaHeight,
        left: ((width - mediaWidth) * parseFloat(posX)) / 100,
        top: ((height - mediaHeight) * parseFloat(posY)) / 100,
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(hero)
    return () => observer.disconnect()
  }, [heroRef])

  return (box) =>
    frame && {
      left: frame.left + box[0] * frame.width,
      top: frame.top + box[1] * frame.height,
      width: box[2] * frame.width,
      height: box[3] * frame.height,
    }
}

function HeroSlider() {
  const [active, setActive] = useState(0)
  const heroRef = useRef(null)
  const placeBox = useCoverBox(heroRef)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [])

  const go = (direction) => {
    setActive((index) => (index + direction + slides.length) % slides.length)
  }

  return (
    <section className="hero" aria-label="Tanıtım" ref={heroRef}>
      {slides.map((slide, index) => (
        <div key={slide.src} className={`hero__slide${index === active ? ' is-active' : ''}`}>
          {slide.type === 'video' ? (
            <video
              className="hero__media"
              poster={slide.poster}
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={slide.mobileSrc} type="video/mp4" media="(max-width: 768px)" />
              <source src={slide.src} type="video/mp4" />
            </video>
          ) : (
            <img className="hero__media" src={slide.src} alt={slide.alt} loading={index === 0 ? undefined : 'lazy'} />
          )}
          {placeBox(slide.ctaBox) && (
            <Link
              to={slide.cta.to}
              className="hero__cta"
              style={placeBox(slide.ctaBox)}
              aria-label={slide.cta.label}
              tabIndex={index === active ? 0 : -1}
            />
          )}
        </div>
      ))}

      <button type="button" className="hero__arrow hero__arrow--prev" aria-label="Önceki slayt" onClick={() => go(-1)}>
        <Icon name="chevron-left" size={26} />
      </button>
      <button type="button" className="hero__arrow hero__arrow--next" aria-label="Sonraki slayt" onClick={() => go(1)}>
        <Icon name="chevron-right" size={26} />
      </button>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="home-services">
        <div className="container home-services__grid">
          {homeServices.map((service) => (
            <Link key={service.to} to={service.to} className="service-card">
              <div className="service-card__content">
                <div className="service-card__title">{service.title}</div>
              </div>
              <div className="service-card__image">
                <img
                  src={service.image}
                  alt={`${service.title} hizmeti`}
                  width={imageSizes[service.image]?.[0]}
                  height={imageSizes[service.image]?.[1]}
                  loading="lazy"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="intro">
        <div className="container intro__grid">
          <div className="intro__content">
            <span className="eyebrow">Elartek Metal</span>
            <h1>Lazer Kesim, Büküm, Kaynak</h1>
            <p>
              Elartek Metal olarak Esenyurt / İstanbul’daki atölyemizde{' '}
              <Link to="/lazer-kesim">fiber lazer kesim</Link>,{' '}
              <Link to="/sac-kesim-bukum">CNC sac kesim ve abkant büküm</Link>, <Link to="/kaynak">kaynak</Link> ve{' '}
              <Link to="/giyotin">giyotin kesim</Link> hizmetleri sunuyoruz. Çelik, paslanmaz çelik, alüminyum ve
              daha birçok malzemede tekil parçadan seri üretime kadar projelerinizi yüksek hassasiyetle, hızlı ve
              ekonomik şekilde tamamlıyoruz.
            </p>
            <h2 className="intro__subtitle">Neden Elartek Metal?</h2>
            <ul className="why-list">
              {whyUs.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/hakkimizda" className="btn btn--primary">
              <span>Hakkımızda</span>
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="intro__media">
            <video
              src="/assets/video/Video-Cover.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Elartek Metal üretim videosu"
            />
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta__overlay" />
        <div className="container home-cta__inner">
          <h2 className="home-cta__title">
            <span className="home-cta__highlight">Lazer Kesim ve Büküm</span>
          </h2>
          <div className="home-cta__subtitle">Yüksek Hız ve Hassasiyet</div>
          <p>Üretim zamanı ve fiyatlar için bize ulaşın.</p>
          <Link to="/iletisim" className="btn btn--light">
            İletişim
          </Link>
        </div>
      </section>
    </>
  )
}
