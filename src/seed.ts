import { getPayload } from 'payload'
import config from './payload.config'

async function seed() {
  const payload = await getPayload({ config: await config })

  console.log('🌱 Seeding database...')

  // 1. Update Site Settings
  console.log('📝 Updating site settings...')
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      companyName: 'Kirjoituskonekauppa, Pärnänen & Pojat',
      tagline: 'Perinteistä kirjoittamista vuodesta 1957',
      contact: {
        address: 'Jääkärinkatu 9, 00150 Helsinki',
        phone: '09 323431267',
        email: 'info@kirjoituskonekauppa.fi',
      },
    },
  })

  // 2. Update Homepage
  console.log('🏠 Updating homepage...')
  await payload.updateGlobal({
    slug: 'homepage',
    data: {
      hero: {
        title: 'Tervetuloa Kirjoituskonekauppaan',
        subtitle:
          'Paikkaan, jossa perinteinen kirjoittaminen herää eloon! Olemme erikoistuneet kirjoituskoneiden huoltoon, myyntiin ja entisöintiin.',
      },
      servicesPreview: {
        title: 'Palvelumme',
        description:
          'Kirjoituskonekauppa, Pärnänen & Pojat tarjoaa asiantuntevaa palvelua kaikenlaisiin kirjoituskoneisiin.',
      },
      tradition: {
        title: 'Perinteitä ja laatua jo vuodesta 1957',
      },
    },
  })

  // 3. Create Services
  console.log('🛠 Creating services...')

  const services = [
    {
      title: 'Perushuolto',
      category: 'huolto',
      shortDescription:
        'Mekaanisten osien puhdistus ja voitelu, mustenauhojen vaihto sekä näppäinten tarkistus.',
      description: '',
      features: [
        { feature: 'Mekaanisten osien puhdistus ja voitelu' },
        { feature: 'Mustenauhojen vaihto' },
        { feature: 'Näppäinten ja telan tarkistus sekä säätö' },
        { feature: 'Pienet korjaukset ja varaosien vaihto' },
      ],
      slug: 'perushuolto',
    },
    {
      title: 'Klassikkokoneet',
      category: 'myynti',
      shortDescription:
        'Laaja valikoima huollettuja ja täysin toimintakuntoisia koneita eri aikakausilta.',
      description: '',
      slug: 'klassikkokoneet',
    },
    {
      title: 'Täydellinen entisöinti',
      category: 'entisointi',
      shortDescription: 'Palauta koneesi alkuperäiseen loistoonsa täydellisellä entisöinnillä.',
      description: '',
      features: [
        { feature: 'Koneiston täydellinen purku, puhdistus ja kunnostus' },
        { feature: 'Maalipinnan ja merkkien ehostus' },
        { feature: 'Uusien osien valmistus tarvittaessa' },
        { feature: 'Testaus ja hienosäätö alkuperäisen käyttötuntuman palauttamiseksi' },
      ],
      slug: 'taydellinen-entisointi',
    },
  ]

  for (const service of services) {
    await payload.create({
      collection: 'services',
      data: service as any,
    })
    console.log(`  ✅ Created service: ${service.title}`)
  }

  // 4. Create Sample Products
  console.log('📦 Creating sample products...')

  const products = [
    {
      name: 'Olympia SM3',
      category: 'for-sale',
      manufacturer: 'Olympia',
      model: 'SM3',
      year: 1958,
      price: 350,
      status: 'available' as const,
      shortDescription:
        'Klassinen saksalainen kirjoituskone erinomaisessa kunnossa. Toimii täydellisesti.',
      description: '',
      slug: 'olympia-sm3-1958',
    },
    {
      name: 'Underwood Standard Portable',
      category: 'restored',
      manufacturer: 'Underwood',
      model: 'Standard Portable',
      year: 1935,
      price: 550,
      status: 'available' as const,
      shortDescription:
        'Täysin entisöity amerikkalainen klassikko 1930-luvulta. Harvinainen keräilykappale.',
      description: '',
      slug: 'underwood-standard-portable-1935',
    },
    {
      name: 'Royal Quiet De Luxe',
      category: 'for-sale',
      manufacturer: 'Royal',
      model: 'Quiet De Luxe',
      year: 1947,
      price: 420,
      status: 'sold' as const,
      shortDescription:
        'Legendaarinen malli 1940-luvulta. Tunnettiin yhdestä historian kuuluisimmista kirjailijoista.',
      description: '',
      slug: 'royal-quiet-deluxe-1947',
    },
  ]

  for (const product of products) {
    await payload.create({
      collection: 'products',
      data: product as any,
    })
    console.log(`  ✅ Created product: ${product.name}`)
  }

  console.log('✨ Database seeded successfully!')
  process.exit(0)
}

seed().catch((error) => {
  console.error('❌ Error seeding database:', error)
  process.exit(1)
})
