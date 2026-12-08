import PageBanner from '../components/PageBanner'
import { aboutParagraphs } from '../data/site'

export default function About() {
  return (
    <div className="page about-page">
      <PageBanner title="Hakkımızda" anchor="hakkimizda-icerik" />

      <section className="about-content" id="hakkimizda-icerik">
        <div className="container about-grid">
          <div className="about-text">
            <span className="eyebrow">www.elartekmetal.com</span>
            <h2>Firmamız Hakkında</h2>
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index}>
                {paragraph.map((part, partIndex) =>
                  part.strong ? <strong key={partIndex}>{part.text}</strong> : <span key={partIndex}>{part.text}</span>,
                )}
              </p>
            ))}
          </div>

          <div className="about-images" aria-hidden="true">
            <img className="about-images__one" src="/assets/images/lazer-kesim.webp" alt="" loading="lazy" />
            <img className="about-images__two" src="/assets/images/sac-kesim-bukum.webp" alt="" loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  )
}
