import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'

export default async function ContactPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const settings = await payload.findGlobal({
    slug: 'site-settings',
  })

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1>Yhteystiedot</h1>
          <p>Tule käymään liikkeessämme tai ota yhteyttä – autamme mielellämme!</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-card">
              <h2>📍 Osoite</h2>
              <p>{settings.contact?.address || 'Jääkärinkatu 9, 00150 Helsinki'}</p>
            </div>

            <div className="contact-info-card">
              <h2>📞 Puhelin</h2>
              <p>
                <a href={`tel:${settings.contact?.phone?.replace(/\s/g, '')}`}>
                  {settings.contact?.phone || '09 323431267'}
                </a>
              </p>
            </div>

            <div className="contact-info-card">
              <h2>✉️ Sähköposti</h2>
              <p>
                <a href={`mailto:${settings.contact?.email}`}>
                  {settings.contact?.email || 'info@kirjoituskonekauppa.fi'}
                </a>
              </p>
            </div>
          </div>

          <div className="opening-hours">
            <h2>Aukioloajat</h2>
            <p>Suosittelemme sopimaan tapaamisen etukäteen puhelimitse tai sähköpostitse.</p>
          </div>

          {settings.socialMedia && (
            <div className="social-media-section">
              <h2>Seuraa meitä sosiaalisessa mediassa</h2>
              <div className="social-links">
                {settings.socialMedia.facebook && (
                  <a
                    href={settings.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    Facebook
                  </a>
                )}
                {settings.socialMedia.instagram && (
                  <a
                    href={settings.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    Instagram
                  </a>
                )}
                {settings.socialMedia.twitter && (
                  <a
                    href={settings.socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
