# 🌱 CO₂ Emisijų Skaičiuoklė

**Viešojo ir asmeninio transporto energijos suvartojimo poveikis klimato kaitai**

Moderni, interaktyvi skaičiuoklė, leidžianti palyginti skirtingų transporto priemonių CO₂ emisijas ir energijos suvartojimą Lietuvoje. Projektas skirtas padėti vartotojams priimti aplinkosauginius sprendimus transporto srityje.

## ✨ Funkcijos

### 🚗 Transporto Priemonės
- **Asmeninis automobilis** - su skirtingais kuro tipais (benzinas, dyzelinas, dujos, hibridas, elektra)
- **Viešasis transportas** - miesto ir tarpmiestiniai autobusai, elektriniai ir dyzeliniai traukiniai
- **Ekologiškas transportas** - dviratis ir ėjimas pėsčiomis

### 📊 Skaičiavimai ir Analizė
- **CO₂ emisijų skaičiavimas** - tikslūs skaičiavimai pagal Lietuvos duomenis
- **Energijos suvartojimo analizė** - palyginimas tarp skirtingų transporto tipų
- **Ekologinė nauda** - vizualizacija sutaupytos CO₂ emisijos ekvivalentais
- **Interaktyvūs grafikai** - Chart.js pagrindu sukurta palyginimo diagrama

### 🎯 Aplinkosauginiai Ekvivalentai
- Medžio dienos CO₂ sugerimui
- LED lemputės darbo valandos
- Išmaniojo telefono įkrovimai
- Puodeliai kavos gamybos
- Kilogramai jautienos gamybos

## 🚀 Paleidimas

### Reikalavimai
- Node.js (versija 14 ar naujesnė)
- npm arba yarn

### Instaliacija
```bash
# Klonuoti repozitoriją
git clone https://github.com/juozas393/CO2-ma-inimas.git
cd CO2-ma-inimas

# Instaliuoti priklausomybes
npm install

# Paleisti serverį
npm start
```

### Development režimas
```bash
# Paleisti su automatinio perkrovimo funkcija
npm run dev
```

Aplikacija bus prieinama adresu: `http://localhost:3000`

## 🏗️ Projektų Struktūra

```
CO2-ma-inimas/
├── PVP/                    # Pagrindinis projekto katalogas
│   ├── index.html         # Pagrindinis HTML failas
│   ├── style.css          # CSS stiliai
│   ├── script.js          # JavaScript funkcionalumas
│   ├── server.js          # Node.js serveris
│   ├── package.json       # NPM konfigūracija
│   └── 404.html          # 404 klaidos puslapis
├── README.md              # Projekto dokumentacija
└── .gitignore            # Git ignoravimo taisyklės
```

## 🧮 Skaičiavimo Metodika

### Automobilių Emisijos
- **Benzinas**: 2310 g CO₂/l
- **Dyzelinas**: 2680 g CO₂/l  
- **Dujos (LPG)**: 1510 g CO₂/l
- **Hibridas**: Sumažintos emisijos pagal kuro tipą
- **Elektrinis**: Pagal Lietuvos elektros gamybos mišinį

### Viešasis Transportas
- **Miesto autobusas**: 75 g CO₂/km keleiviui
- **Tarpmiestinis autobusas**: 30 g CO₂/km keleiviui
- **Elektrinis traukinys**: 25 g CO₂/km keleiviui
- **Dyzelinis traukinys**: 55 g CO₂/km keleiviui

### Duomenų Šaltiniai
- Europos aplinkos agentūra (EEA)
- Tarptautinė energetikos agentūra (IEA)
- Lietuvos energetikos institutas
- Lietuvos transporto statistikos duomenys

## 🎨 Technologijos

### Frontend
- **HTML5** - semantinė struktūra
- **CSS3** - modernūs stiliai su CSS kintamaisiais
- **JavaScript (ES6+)** - interaktyvumas ir skaičiavimai
- **Bootstrap 5** - responsive dizainas
- **Chart.js** - interaktyvūs grafikai

### Backend
- **Node.js** - serverio aplinka
- **HTTP modulis** - statinio failų servavimas

### Performance Optimizacijos
- **Lazy loading** paveikslėliams
- **Minimalūs bundle dydžiai**
- **Optimizuoti CSS selektoriai**
- **Efektyvus DOM valdymas**

## 📱 Responsive Dizainas

Aplikacija pilnai pritaikyta visoms įrenginių kategorijoms:
- 📱 Mobilieji telefonai (320px+)
- 📱 Planšetės (768px+)
- 💻 Nešiojamieji kompiuteriai (1024px+)
- 🖥️ Stacionarūs kompiuteriai (1200px+)

## 🌍 Aplinkosauginis Poveikis

Šis projektas prisideda prie:
- **Klimato kaitos mažinimo** - skatina ekologiškesnius transporto sprendimus
- **Aplinkos sąmoningumo** - padeda suprasti transporto poveikį aplinkai
- **Mokslinio švietimo** - teikia tikslų informaciją apie emisijas

## 🤝 Prisidėjimas

Projektas atviras visų, kurie nori prisidėti prie aplinkos apsaugos:

1. **Fork** repozitoriją
2. Sukurkite **feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit** pakeitimus (`git commit -m 'Add some AmazingFeature'`)
4. **Push** į branch (`git push origin feature/AmazingFeature`)
5. Atidarykite **Pull Request**

## 📄 Licencija

Šis projektas licencijuotas pagal MIT licenciją - žiūrėkite [LICENSE](LICENSE) failą detalesnėms informacijoms.

## 👥 Komanda

**KTU K555 Komanda 2025**
- Projektas sukurtas Kauno technologijos universiteto studentų komandos

## 📞 Kontaktai

- **GitHub**: [@juozas393](https://github.com/juozas393)
- **Projektas**: [CO2-ma-inimas](https://github.com/juozas393/CO2-ma-inimas)

## 🔮 Ateities Planai

- [ ] Pridėti daugiau transporto priemonių tipų
- [ ] Integruoti realaus laiko duomenis
- [ ] Sukurti mobilųją aplikaciją
- [ ] Pridėti daugiakalbį palaikymą
- [ ] Integruoti su viešojo transporto API
- [ ] Pridėti asmeninę statistiką

---

**🌱 Kiekvienas mūsų sprendimas svarbus planetai!**

*Prisidėkite prie ekologiškesnio transporto - pradėkite nuo šios skaičiuoklės!*
