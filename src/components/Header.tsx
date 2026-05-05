import React from 'react'
import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'

interface HeaderProps {
  settings?: SiteSetting
}

export const Header: React.FC<HeaderProps> = ({ settings }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <Link href="/">
              {settings?.logo && typeof settings.logo === 'object' && 'url' in settings.logo ? (
                <img
                  src={settings.logo.url || ''}
                  alt={settings.companyName || 'Kirjoituskonekauppa'}
                  className="logo"
                />
              ) : (
                <h1 className="company-name">
                  {settings?.companyName || 'Kirjoituskonekauppa, Pärnänen & Pojat'}
                </h1>
              )}
            </Link>
            {settings?.tagline && <p className="tagline">{settings.tagline}</p>}
          </div>
          <nav className="main-nav">
            <ul>
              <li>
                <Link href="/">Etusivu</Link>
              </li>
              <li>
                <Link href="/palvelut">Palvelut</Link>
              </li>
              <li>
                <Link href="/tuotteet">Tuotteet</Link>
              </li>
              <li>
                <Link href="/yhteystiedot">Yhteystiedot</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
