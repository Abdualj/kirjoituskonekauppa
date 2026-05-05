import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const products = await payload.find({
      collection: 'products',
      limit: 100,
    })

    return products.docs.map((product) => ({
      slug: product.slug,
    }))
  } catch (error) {
    console.log('Could not generate static params:', error)
    return []
  }
}

export const dynamic = 'force-dynamic'

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const products = await payload.find({
    collection: 'products',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const product = products.docs[0]

  if (!product) {
    notFound()
  }

  return (
    <div className="product-single">
      <div className="container">
        <div className="product-header">
          <h1>{product.name}</h1>
          <div className="product-meta">
            {product.manufacturer && <span className="manufacturer">{product.manufacturer}</span>}
            {product.model && <span className="model">Malli: {product.model}</span>}
            {product.year && <span className="year">Vuosi: {product.year}</span>}
          </div>
          <div className="status-price">
            {product.price && <p className="price">{product.price} €</p>}
            {product.status === 'sold' && <span className="badge sold">Myyty</span>}
            {product.status === 'reserved' && <span className="badge reserved">Varattu</span>}
            {product.status === 'available' && <span className="badge available">Saatavilla</span>}
          </div>
        </div>

        <div className="product-content">
          <div className="product-images">
            {product.images && product.images.length > 0 ? (
              <div className="image-gallery">
                {product.images.map((item, index) => {
                  if (typeof item.image === 'object' && item.image && 'url' in item.image) {
                    return (
                      <img
                        key={index}
                        src={item.image.url || ''}
                        alt={`${product.name} - kuva ${index + 1}`}
                      />
                    )
                  }
                  return null
                })}
              </div>
            ) : product.thumbnail &&
              typeof product.thumbnail === 'object' &&
              'url' in product.thumbnail ? (
              <img src={product.thumbnail.url || ''} alt={product.name} />
            ) : null}
          </div>

          <div className="product-details">
            <div className="description">
              <h3>Kuvaus</h3>
              <p>{product.shortDescription}</p>
            </div>

            {product.condition && (
              <div className="condition">
                <h3>Kunto</h3>
                {/* Rich text content */}
              </div>
            )}
          </div>
        </div>

        {product.status === 'available' && (
          <div className="contact-cta">
            <h3>Kiinnostuitko tästä koneesta?</h3>
            <p>Ota yhteyttä niin kerromme lisää ja voimme sopia katselusta!</p>
            <div className="contact-info">
              <p>📞 09 323431267</p>
              <p>✉️ info@kirjoituskonekauppa.fi</p>
              <p>📍 Jääkärinkatu 9, 00150 Helsinki</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
