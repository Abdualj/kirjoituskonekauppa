import React from 'react'
import Link from 'next/link'
import type { Service } from '@/payload-types'

interface ServiceCardProps {
  service: Service
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Link href={`/palvelut/${service.slug}`} className="service-card">
      <div className="service-card-content">
        {service.thumbnail &&
          typeof service.thumbnail === 'object' &&
          'url' in service.thumbnail && (
            <div className="service-card-image">
              <img src={service.thumbnail.url || ''} alt={service.title} />
            </div>
          )}
        <div className="service-card-body">
          <h3>{service.title}</h3>
          <p>{service.shortDescription}</p>
          <span className="read-more">Lue lisää →</span>
        </div>
      </div>
    </Link>
  )
}
