import PageBanner from '../components/PageBanner'
import Icon from '../components/Icon'
import { company } from '../data/site'

const mapQuery = encodeURIComponent(
  'Akçaburgaz Mah. Ahmet Yesevi Cad. No:35 D:22 Esenyurt / İstanbul',
)

const contactItems = [
  { icon: 'phone', label: 'Telefon', value: company.phone, href: company.phoneHref },
  { icon: 'mail', label: 'E-Mail', value: company.email, href: company.emailHref },
  {
    icon: 'map-pin',
    label: 'Adres',
    value: (
      <>
        {company.addressLines[0]}
        <br />
        {company.addressLines[1]}
      </>
    ),
  },
  {
    icon: 'globe',
    label: 'Web Sitesi',
    value: 'elartek.com',
    href: 'https://elartek.com',
    external: true,
  },
]

export default function Contact() {
  return (
    <div className="page contact-page">
      <PageBanner title="İletişim" anchor="iletisim-icerik" />

      <section className="contact-content" id="iletisim-icerik">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Bize Ulaşın</h2>
            <ul className="contact-list">
              {contactItems.map((item, index) => {
                const content = (
                  <>
                    <span className="contact-list__icon">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <span className="contact-list__text">
                      <strong>{item.label}</strong>
                      <span>{item.value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={`${item.label}-${index}`}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                      >
                        {content}
                      </a>
                    ) : (
                      <div>{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="contact-map">
            <h2>Adresimiz</h2>
            <div className="contact-map__frame">
              <iframe
                title="Elartek Metal konumu"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=m&z=12&output=embed&iwloc=near`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
