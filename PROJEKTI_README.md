# Kirjoituskonekauppa, Pärnänen & Pojat

Tämä on Payload CMS -pohjainen verkkosivusto Kirjoituskonekauppa, Pärnänen & Pojat -yritykselle. Sivusto tarjoaa kirjoituskoneiden huolto-, myynti- ja entisöintipalveluita.

## Ominaisuudet

- ✅ **Moderni Payload CMS 3.0** - Helppo sisällönhallinta
- ✅ **PostgreSQL-tietokanta** - Luotettava tietojen tallennus
- ✅ **Next.js 16** - Nopea ja SEO-ystävällinen
- ✅ **Responsiivinen suunnittelu** - Toimii kaikilla laitteilla
- ✅ **Kauniit komponentit** - Header, Footer, Service Cards, Product Cards
- ✅ **Dynaamiset sivut** - Etusivu, Palvelut, Tuotteet, Yhteystiedot

## Sivujen rakenne

### 1. Etusivu (`/`)

- **Hero-osio** - Tervetuloa-teksti ja taustakuva
- **Palveluiden esikatselu** - Kolme pääpalvelua (Huolto, Myynti, Entisöinti)
- **Perinteet ja laatu** - Yrityksen historia vuodesta 1957

### 2. Palvelut (`/palvelut`)

- **Huoltopalvelut** - Mekaanisten osien huolto, mustenauhojen vaihto
- **Myyntipalvelut** - Huolletut ja toimintakuntoiset koneet
- **Entisöintipalvelut** - Täydellinen kunnostus alkuperäiseen loistoonsa

### 3. Yksittäinen palvelu (`/palvelut/[slug]`)

- Kaksisarakkeinen layout
- Iso kuva vasemmalla
- Yksityiskohtainen kuvaus oikealla
- Ominaisuuslista
- Yhteystiedot

### 4. Tuotteet (`/tuotteet`)

- Saatavilla olevat kirjoituskoneet
- Myydyt koneet (inspiraatioksi)
- Kortit valmistajatiedoilla, hinnoilla ja tiloilla

### 5. Yksittäinen tuote (`/tuotteet/[slug]`)

- Kuvagalleria
- Tuotetiedot (valmistaja, malli, vuosi)
- Kunto
- Hinta ja saatavuus
- Yhteystiedot

### 6. Yhteystiedot (`/yhteystiedot`)

- Osoite: Jääkärinkatu 9, 00150 Helsinki
- Puhelin: 09 323431267
- Sähköposti: info@kirjoituskonekauppa.fi
- Sosiaalisen median linkit

## Tekninen rakenne

### Collections (Kokoelmat)

#### Services

- `title` - Palvelun nimi
- `category` - Huolto / Myynti / Entisöinti
- `shortDescription` - Lyhyt kuvaus korteissa
- `description` - Yksityiskohtainen kuvaus (Rich Text)
- `thumbnail` - Esikatselukuva
- `image` - Pääkuva
- `features` - Ominaisuuslista
- `slug` - URL-tunniste

#### Products

- `name` - Tuotteen nimi
- `category` - Myynnissä / Entisöity / Keräilykappale
- `manufacturer` - Valmistaja
- `model` - Malli
- `year` - Vuosimalli
- `price` - Hinta (€)
- `status` - Saatavilla / Varattu / Myyty
- `shortDescription` - Lyhyt kuvaus
- `description` - Yksityiskohtainen kuvaus (Rich Text)
- `thumbnail` - Esikatselukuva
- `images` - Kuvagalleria
- `condition` - Kuntokuvaus (Rich Text)
- `slug` - URL-tunniste

### Globals (Yleiset asetukset)

#### Site Settings

- `companyName` - Yrityksen nimi
- `logo` - Logo
- `tagline` - Iskulause
- `contact` - Yhteystiedot (osoite, puhelin, sähköposti)
- `socialMedia` - Facebook, Instagram, Twitter
- `aboutUs` - Meistä-teksti

#### Homepage

- `hero` - Hero-osion sisältö
- `servicesPreview` - Palveluiden esikatselu
- `tradition` - Perinteet ja laatu -osio

## Asennus ja käyttö

### 1. Asenna riippuvuudet

\`\`\`bash
pnpm install
\`\`\`

### 2. Määritä ympäristömuuttujat

Luo `.env` -tiedosto projektin juureen:

\`\`\`env
DATABASE_URL=postgres://username:password@localhost:5432/kirjoituskonekauppa
PAYLOAD_SECRET=your-secret-key-here
\`\`\`

### 3. Käynnistä tietokanta

Jos käytät Docker Composea:

\`\`\`bash
docker-compose up -d
\`\`\`

Tai käytä omaa PostgreSQL-asennustasi.

### 4. Käynnistä kehityspalvelin

\`\`\`bash
pnpm dev
\`\`\`

Sivusto avautuu osoitteessa `http://localhost:3000`

Admin-paneeli: `http://localhost:3000/admin`

### 5. Luo ensimmäinen käyttäjä

Käy osoitteessa `http://localhost:3000/admin` ja luo admin-käyttäjä.

### 6. Lisää sisältöä

1. **Sivuston asetukset** - Päivitä yhteystiedot ja yritystiedot
2. **Etusivu** - Muokkaa hero-osio ja muut tekstit
3. **Palvelut** - Lisää huolto-, myynti- ja entisöintipalvelut
4. **Tuotteet** - Lisää kirjoituskoneita myyntiin

## Tuotantoon vienti

### Rakenna projekti

\`\`\`bash
pnpm build
\`\`\`

### Käynnistä tuotantopalvelin

\`\`\`bash
pnpm start
\`\`\`

## Teknologiat

- **Payload CMS 3.84.1** - Headless CMS
- **Next.js 16.2.3** - React Framework
- **PostgreSQL** - Tietokanta
- **TypeScript** - Tyyppiturvallisuus
- **Lexical Editor** - Rich Text -editori

## Tuki

Jos tarvitset apua, katso:

- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## Lisenssi

MIT

---

**Kirjoituskonekauppa, Pärnänen & Pojat**  
_Perinteistä kirjoittamista vuodesta 1957_
