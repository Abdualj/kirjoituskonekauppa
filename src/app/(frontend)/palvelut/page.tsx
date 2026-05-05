import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { ServiceCard } from '@/components/ServiceCard'

export default async function ServicesPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const services = await payload.find({
    collection: 'services',
    limit: 100,
  })

  // Group services by category
  const huoltoServices = services.docs.filter((s) => s.category === 'huolto')
  const myyntiServices = services.docs.filter((s) => s.category === 'myynti')
  const entisointiServices = services.docs.filter((s) => s.category === 'entisointi')

  return (
    <div className="services-page">
      <section className="page-header">
        <div className="container">
          <h1>Meidän Palvelut</h1>
          <p>
            Kirjoituskonekauppa, Pärnänen & Pojat tarjoaa asiantuntevaa palvelua kaikenlaisiin
            kirjoituskoneisiin. Olipa kyseessä vanhan suosikin huolto, uuden koneen hankinta tai
            arvokkaan klassikon entisöinti, meiltä saat asiantuntevaa apua ja laadukasta käsityötä.
          </p>
        </div>
      </section>

      {/* Huoltopalvelut */}
      {huoltoServices.length > 0 && (
        <section className="service-category-section">
          <div className="container">
            <h2>🛠 Huoltopalvelut</h2>
            <p className="category-description">
              Kirjoituskoneet ovat kestäviä laitteita, mutta aika ja käyttö jättävät jälkensä.
              Tarjoamme kattavan huoltopalvelun, joka pitää koneesi toimintakunnossa vuosikymmeniä
              eteenpäin.
            </p>
            <div className="services-grid">
              {huoltoServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Myyntipalvelut */}
      {myyntiServices.length > 0 && (
        <section className="service-category-section">
          <div className="container">
            <h2>🖋 Myyntipalvelut</h2>
            <p className="category-description">
              Etsitkö omaa kirjoituskonetta? Meiltä löydät laajan valikoiman huollettuja ja täysin
              toimintakuntoisia koneita eri aikakausilta. Autamme valitsemaan juuri sinun
              tarpeisiisi sopivan kirjoituskoneen!
            </p>
            <div className="services-grid">
              {myyntiServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Entisöintipalvelut */}
      {entisointiServices.length > 0 && (
        <section className="service-category-section">
          <div className="container">
            <h2>🔧 Entisöintipalvelut</h2>
            <p className="category-description">
              Jos omistat vanhan, mutta rakkaan kirjoituskoneen, joka kaipaa uuden elämän, me voimme
              auttaa! Entisöintipalvelumme palauttaa koneesi alkuperäiseen loistoonsa.
            </p>
            <div className="services-grid">
              {entisointiServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
