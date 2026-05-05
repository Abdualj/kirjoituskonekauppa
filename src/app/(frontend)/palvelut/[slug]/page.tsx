import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const services = await payload.find({
      collection: 'services',
      limit: 100,
    })

    return services.docs.map((service) => ({
      slug: service.slug,
    }))
  } catch (error) {
    console.log('Could not generate static params:', error)
    return []
  }
}

export const dynamic = 'force-dynamic'

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const services = await payload.find({
    collection: 'services',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const service = services.docs[0]

  if (!service) {
    notFound()
  }

  return (
    <div className="service-single">
      <div className="container">
        <div className="service-header">
          <h1>{service.title}</h1>
          <span className="category-badge">{service.category}</span>
        </div>

        <div className="service-content">
          <div className="service-image">
            {service.image && typeof service.image === 'object' && 'url' in service.image && (
              <img src={service.image.url || ''} alt={service.title} />
            )}
          </div>

          <div className="service-description">
            {service.description && (
              <div className="rich-text">
                {/* Rich text content will be rendered here */}
                <p>{service.shortDescription}</p>
              </div>
            )}

            {service.features && service.features.length > 0 && (
              <div className="features">
                <h3>Palveluun kuuluu:</h3>
                <ul>
                  {service.features.map((item, index) => (
                    <li key={index}>✔️ {item.feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="contact-cta">
          <h3>Kiinnostuitko?</h3>
          <p>Ota yhteyttä ja kerro tarpeistasi. Autamme mielellämme!</p>
          <div className="contact-info">
            <p>📞 09 323431267</p>
            <p>✉️ info@kirjoituskonekauppa.fi</p>
          </div>
        </div>
      </div>
    </div>
  )
}
