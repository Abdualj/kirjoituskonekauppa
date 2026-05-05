import React from 'react'
import Link from 'next/link'
import type { Product } from '@/payload-types'

interface ProductCardProps {
  product: Product
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/tuotteet/${product.slug}`} className="product-card">
      <div className="product-card-content">
        {product.thumbnail &&
          typeof product.thumbnail === 'object' &&
          'url' in product.thumbnail && (
            <div className="product-card-image">
              <img src={product.thumbnail.url || ''} alt={product.name} />
            </div>
          )}
        <div className="product-card-body">
          <h3>{product.name}</h3>
          {product.manufacturer && <p className="manufacturer">{product.manufacturer}</p>}
          {product.price && <p className="price">{product.price} €</p>}
          <p className="description">{product.shortDescription}</p>
          {product.status === 'sold' && <span className="badge sold">Myyty</span>}
          {product.status === 'reserved' && <span className="badge reserved">Varattu</span>}
          {product.status === 'available' && <span className="badge available">Saatavilla</span>}
        </div>
      </div>
    </Link>
  )
}
