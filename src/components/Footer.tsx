import React from 'react'
import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'

interface FooterProps {
  settings?: SiteSetting
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>{settings?.companyName || 'Kirjoituskonekauppa, Pärnänen & Pojat'}</h3>
            <p>{settings?.tagline || 'Perinteistä kirjoittamista vuodesta 1957'}</p>
          </div>

          {settings?.contact && (
            <div className="footer-section">
              <h4>Yhteystiedot</h4>
              <p>📍 {settings.contact.address}</p>
              <p>📞 {settings.contact.phone}</p>
              <p>
                ✉️ <a href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a>
              </p>
            </div>
          )}

          {settings?.socialMedia && (
            <div className="footer-section">
              <h4>Seuraa meitä</h4>
              <div className="social-links">
                {settings.socialMedia.facebook && (
                  <a href={settings.socialMedia.facebook} target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                )}
                {settings.socialMedia.instagram && (
                  <a
                    href={settings.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                )}
                {settings.socialMedia.twitter && (
                  <a href={settings.socialMedia.twitter} target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            {settings?.companyName || 'Kirjoituskonekauppa, Pärnänen & Pojat'}. Kaikki oikeudet
            pidätetään.
          </p>
        </div>
      </div>
    </footer>
  )
}
