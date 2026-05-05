import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { ProductCard } from '@/components/ProductCard'

export default async function ProductsPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const products = await payload.find({
    collection: 'products',
    limit: 100,
  })

  const availableProducts = products.docs.filter((p) => p.status === 'available')
  const soldProducts = products.docs.filter((p) => p.status === 'sold')

  return (
    <div className="products-page">
      <section className="page-header">
        <div className="container">
          <h1>Tuotteet</h1>
          <p>
            Tutustu valikoimaamme! Meiltä löydät huollettuja ja täysin toimintakuntoisia
            kirjoituskoneita eri aikakausilta. Jokainen kone on tarkastettu ja huollettu
            huolellisesti ennen myyntiä.
          </p>
        </div>
      </section>

      {availableProducts.length > 0 && (
        <section className="products-section">
          <div className="container">
            <h2>Saatavilla olevat koneet</h2>
            <div className="products-grid">
              {availableProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {soldProducts.length > 0 && (
        <section className="products-section sold-products">
          <div className="container">
            <h2>Myydyt koneet</h2>
            <p className="section-note">
              Nämä koneet ovat jo löytäneet uuden kodin, mutta niitä voi katsella inspiraation
              lähteenä!
            </p>
            <div className="products-grid">
              {soldProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
