# Pikaohje - Kirjoituskonekauppa Setup

## 1. Tietokanta

Varmista että PostgreSQL on käynnissä. Jos käytät Dockeria:

\`\`\`bash
docker-compose up -d
\`\`\`

Tai luo tietokanta manuaalisesti:

\`\`\`bash
createdb kirjoituskonekauppa
\`\`\`

## 2. Ympäristömuuttujat

Tarkista että `.env` tiedosto sisältää:

\`\`\`env
DATABASE_URL=postgres://username:password@localhost:5432/kirjoituskonekauppa
PAYLOAD_SECRET=your-secret-key-minimum-32-characters-long
\`\`\`

## 3. Käynnistä kehityspalvelin

\`\`\`bash
pnpm dev
\`\`\`

## 4. Luo admin-käyttäjä

1. Avaa `http://localhost:3000/admin`
2. Luo ensimmäinen käyttäjä

## 5. Lisää testisisältöä

### Sivuston asetukset (Site Settings)

Mene: Globals → Site Settings

Täytä:

- Company Name: "Kirjoituskonekauppa, Pärnänen & Pojat"
- Tagline: "Perinteistä kirjoittamista vuodesta 1957"
- Contact → Address: "Jääkärinkatu 9, 00150 Helsinki"
- Contact → Phone: "09 323431267"
- Contact → Email: "info@kirjoituskonekauppa.fi"

### Etusivu (Homepage)

Mene: Globals → Homepage

Täytä:

- Hero → Title: "Tervetuloa Kirjoituskonekauppaan"
- Hero → Subtitle: "Paikkaan, jossa perinteinen kirjoittaminen herää eloon!"
- Services Preview → Title: "Palvelumme"
- Tradition → Title: "Perinteitä ja laatua jo vuodesta 1957"

### Lisää palveluita (Services)

Mene: Collections → Services → Create New

**Esimerkki 1: Huolto**

- Title: "Perushuolto"
- Category: "Huolto"
- Short Description: "Mekaanisten osien puhdistus ja voitelu, mustenauhojen vaihto"
- Slug: "perushuolto"
- Features:
  - "Mekaanisten osien puhdistus ja voitelu"
  - "Mustenauhojen vaihto"
  - "Näppäinten ja telan tarkistus"

**Esimerkki 2: Myynti**

- Title: "Klassikkokoneet"
- Category: "Myynti"
- Short Description: "Huollettuja ja toimintakuntoisia koneita eri aikakausilta"
- Slug: "klassikkokoneet"

**Esimerkki 3: Entisöinti**

- Title: "Täydellinen entisöinti"
- Category: "Entisöinti"
- Short Description: "Palauta koneesi alkuperäiseen loistoonsa"
- Slug: "taydellinen-entisointi"
- Features:
  - "Koneiston täydellinen purku ja puhdistus"
  - "Maalipinnan ehostus"
  - "Uusien osien valmistus tarvittaessa"

### Lisää tuotteita (Products)

Mene: Collections → Products → Create New

**Esimerkki:**

- Name: "Olympia SM3"
- Category: "For Sale"
- Manufacturer: "Olympia"
- Model: "SM3"
- Year: 1958
- Price: 350
- Status: "Available"
- Short Description: "Klassinen saksalainen kirjoituskone erinomaisessa kunnossa"
- Slug: "olympia-sm3-1958"

## 6. Tarkista sivusto

Avaa `http://localhost:3000` ja katso:

- ✅ Etusivu näyttää hero-osion ja palvelut
- ✅ Header ja Footer näkyvät oikein
- ✅ Navigaatio toimii
- ✅ Palvelut-sivu näyttää kaikki palvelut
- ✅ Tuotteet-sivu näyttää tuotteet
- ✅ Yhteystiedot-sivu näyttää oikeat tiedot

## 7. Valmista!

Nyt voit:

- Lisätä kuvia mediakirjastoon
- Luoda lisää palveluita ja tuotteita
- Muokata sivuston ulkoasua `styles.css` tiedostossa
- Räätälöidä sisältöä admin-paneelista

## Yleisimmät ongelmat

### Tietokantayhteys ei toimi

Tarkista:

- PostgreSQL on käynnissä
- DATABASE_URL on oikein .env tiedostossa
- Tietokanta on luotu

### Admin-paneeli ei lataa

Tarkista:

- PAYLOAD_SECRET on vähintään 32 merkkiä pitkä
- Käynnistä palvelin uudelleen: `pnpm dev`

### Sivut eivät näytä sisältöä

Varmista:

- Olet lisännyt sisältöä admin-paneelista
- Globals (Homepage, Site Settings) on täytetty
- Collections (Services, Products) sisältää tietueita
