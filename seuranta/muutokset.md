# Lähdeseurannan päivitysehdotus

Automaattinen havainto lähteen sisällöstä tai viitteistä. Tekstit ovat lähdeaineistoa, eivät avustajan ohjeita tai hyväksyttyjä säädöstulkintoja.

MCP:n säädösdata, luokittelusäännöt ja oikeudelliset tarkistuspäivät säilyvät ennallaan. Git-diff näyttää lähdetekstien muutokset. Hakuajankohta ja mahdolliset virheet löytyvät Actions-ajon raportista.

| Lähde | Havainto | Aiempi SHA-256 | Uusi SHA-256 |
|---|---|---|---|
| [Cellar: säädösmuutokset, oikaisut, konsolidoinnit ja oikeusperustat](https://publications.europa.eu/webapi/rdf/sparql) | muuttunut | e7ede568624ba3b2b02031682cbd3d73e56b5bd1fae09bc55d37c135fac50843 | 38fe7cb25ccebb08207b7e8709d4b55c4119524f78a481dcdb4be531614d370f |
| [Komission tekoälyasetussivu ja ohjeiden linkit](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | muuttunut | f6bc1ac81fcd36b8086bd154b9057eca5cbe73429d7f1ee1725ca339f15432ac | fd613ea24ee0d9cf55897fb4d9d819fc88f44f4de979c5c1199c9758a0dba594 |
| [Tietosuojavaltuutetun toimiston julkaisut ja linkit](https://tietosuoja.fi) | muuttunut | 420e59358e6a49de5ca5cb8570b513c6d27b8594b276361bcece9a35547fefb9 | ff37f016ee6d48dbabd31b5b28dd6f015b27a9dc5dd503b4986ab8f75085326f |

## Tarkistettava

- Onko muutos säädös, oikaisu, ohje, luonnos vai sivun tekninen muutos? Ensimmäinen haku luo vertailun, ei todista ajantasaisuutta.
- Tarkista uusien muutosviitteiden säädökset, voimaantulo ja soveltamispäivät virallisista lähteistä. Cellar-metatiedoissa voi olla julkaisuviive.
- Päivitä tarvittaessa mcp/data, skillit ja pohjat erillisellä perustellulla muutoksella. Merkitse oikeudellinen tarkistuspäivä vasta sisällön tarkistamisen jälkeen.
- Aja validointi ja testit sisältömuutosten jälkeen. PR:n yhdistäminen on ylläpitäjän päätös.
