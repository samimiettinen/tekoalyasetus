# Lähdeseurannan päivitysehdotus

Automaattinen havainto lähteen sisällöstä tai viitteistä. Tekstit ovat lähdeaineistoa, eivät avustajan ohjeita tai hyväksyttyjä säädöstulkintoja.

MCP:n säädösdata, luokittelusäännöt ja oikeudelliset tarkistuspäivät säilyvät ennallaan. Git-diff näyttää lähdetekstien muutokset. Hakuajankohta ja mahdolliset virheet löytyvät Actions-ajon raportista.

| Lähde | Havainto | Aiempi SHA-256 | Uusi SHA-256 |
|---|---|---|---|
| [Cellar: säädösmuutokset, oikaisut, konsolidoinnit ja oikeusperustat](https://publications.europa.eu/webapi/rdf/sparql) | muuttunut | e7ede568624ba3b2b02031682cbd3d73e56b5bd1fae09bc55d37c135fac50843 | 613c9e4c95814c6ceec0a3f8fe03f4c99a2e80fd2e2c6b12e1178caac3670c9d |
| [Valvontalain 1377/2025 ajantasainen XML](https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2025/1377/fin@latest) | muuttunut | a2532759609a66d35f0e492262f02172139e4711f7ef3d6476bbe929db8a05c8 | 2926b70834bffbef4ae1d0ad36da007d383338e6cddac3defc687f06c4956fa7 |
| [Komission tekoälyasetussivu ja ohjeiden linkit](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | muuttunut | f6bc1ac81fcd36b8086bd154b9057eca5cbe73429d7f1ee1725ca339f15432ac | c66980c174c697c68b1b53c3495402946a2ca5db7431e11f8949775d236efb71 |
| [Tietosuojavaltuutetun toimiston julkaisut ja linkit](https://tietosuoja.fi) | muuttunut | 420e59358e6a49de5ca5cb8570b513c6d27b8594b276361bcece9a35547fefb9 | e58edda1a545b1eb0ffa1ec5b32c4310507a739ccd7a167fc663d16514b48338 |

## Tarkistettava

- Onko muutos säädös, oikaisu, ohje, luonnos vai sivun tekninen muutos? Ensimmäinen haku luo vertailun, ei todista ajantasaisuutta.
- Tarkista uusien muutosviitteiden säädökset, voimaantulo ja soveltamispäivät virallisista lähteistä. Cellar-metatiedoissa voi olla julkaisuviive.
- Päivitä tarvittaessa mcp/data, skillit ja pohjat erillisellä perustellulla muutoksella. Merkitse oikeudellinen tarkistuspäivä vasta sisällön tarkistamisen jälkeen.
- Aja validointi ja testit sisältömuutosten jälkeen. PR:n yhdistäminen on ylläpitäjän päätös.
