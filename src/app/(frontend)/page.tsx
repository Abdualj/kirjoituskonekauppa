import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import './styles.css'
import { ServiceCard } from '@/components/ServiceCard'
import Link from 'next/link'

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const homepage = await payload.findGlobal({
    slug: 'homepage',
  })

  const services = await payload.find({
    collection: 'services',
    limit: 10,
  })

  // Group services by category
  const huoltoServices = services.docs.filter((s) => s.category === 'huolto')
  const myyntiServices = services.docs.filter((s) => s.category === 'myynti')
  const entisointiServices = services.docs.filter((s) => s.category === 'entisointi')

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{homepage.hero?.title || 'Tervetuloa Kirjoituskonekauppaan'}</h1>
          <p className="hero-subtitle">
            {homepage.hero?.subtitle || 'Paikkaan, jossa perinteinen kirjoittaminen herää eloon!'}
          </p>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="services-preview">
        <div className="container">
          <h2>{homepage.servicesPreview?.title || 'Palvelumme'}</h2>
          <p className="section-description">
            {homepage.servicesPreview?.description ||
              'Kirjoituskonekauppa, Pärnänen & Pojat tarjoaa asiantuntevaa palvelua kaikenlaisiin kirjoituskoneisiin.'}
          </p>

          <div className="services-grid">
            {/* Huolto */}
            <div className="service-category">
              <h3>🛠 Huolto</h3>
              {huoltoServices.slice(0, 1).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            {/* Myynti */}
            <div className="service-category">
              <h3>🖋 Myynti</h3>
              {myyntiServices.slice(0, 1).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            {/* Entisöinti */}
            <div className="service-category">
              <h3>🔧 Entisöinti</h3>
              {entisointiServices.slice(0, 1).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>

          <div className="cta-section">
            <Link href="/palvelut" className="btn btn-primary">
              Katso kaikki palvelut
            </Link>
          </div>
        </div>
      </section>

      {/* Tradition Section */}
      <section className="tradition-section">
        <div className="container">
          <h2>{homepage.tradition?.title || 'Perinteitä ja laatua jo vuodesta 1957'}</h2>
          <div className="tradition-content">
            <p>
              Kirjoituskonekauppa, Pärnänen & Pojat sai alkunsa vuonna 1957, kun Arvo Pärnänen
              perusti pienen verstaan vanhojen kirjoituskoneiden huoltamiseen. Vuosien saatossa
              yritys kasvoi ja siirtyi seuraaville sukupolville, mutta rakkaus mekaanisiin
              kirjoituskoneisiin on pysynyt muuttumattomana.
            </p>
            <p>
              Nykyään jatkamme perinnettä, tarjoten asiakkaillemme laadukkaita koneita ja
              ensiluokkaista palvelua. Kirjoituskoneet eivät ole vain menneisyyden muisto – ne ovat
              ajattomia työkaluja, jotka tuovat kirjoittamiseen ainutlaatuista tuntumaa ja tyyliä.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
