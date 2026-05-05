import React from 'react'
import './styles.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getPayload } from 'payload'
import config from '@/payload.config'

export const metadata = {
  description:
    'Kirjoituskonekauppa, Pärnänen & Pojat - Kirjoituskoneiden huolto, myynti ja entisöinti vuodesta 1957',
  title: 'Kirjoituskonekauppa, Pärnänen & Pojat',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({
    slug: 'site-settings',
  })

  return (
    <html lang="fi">
      <body>
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
