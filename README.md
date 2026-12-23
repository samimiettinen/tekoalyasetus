# Tekoälyasetus

EU:n tekoälyasetuksen (AI Act, asetus (EU) 2024/1689) käyttöönotto yrityksissä, julkisissa organisaatioissa, yhdistyksissä ja muissa organisaatioissa. Kokoelma sisältää skillit Claudelle ja Codexille, käyttöönottopohjat ja riippuvuuksettoman MCP-palvelimen. Kansalliset viranomais- ja seuraamustiedot koskevat Suomea. Muutosasetuksen (EU) 2026/1744 (Digital Omnibus on AI, voimaan 27.7.2026) päivämäärät ja Suomen valvontalaki 1377/2025 ovat mukana.

> **Jokainen tuotos on luonnos, jonka ihminen tarkistaa.** Kokoelma ei ole oikeudellista neuvontaa eikä korvaa juristia. Vastuu lopputuloksesta on käyttäjällä.

## Sisältö

| Osa | Mitä |
|---|---|
| `mcp/` | MCP-palvelin puhtaalla Node.js:llä (18+). Ei npm-riippuvuuksia. Sama syöte, arviointipäivä ja aineisto tuottavat saman tuloksen. Palvelimessa ei ole kielimallia. |
| `mcp/data/` | Virallinen suomenkielinen säädösteksti EUR-Lexistä (alkuperäinen ja muutosasetuksen muutokset erikseen), liite III, kiellot, velvoitteet roolin mukaan, aikataulu, seuraamukset ja valvontaviranomaiset Suomessa. |
| `skills/` | Kahdeksan skilliä käyttöönoton vaiheisiin. |
| `pohjat/` | Täytettävät pohjat: inventaario, luokitusmuistio, perusoikeusarviointi, tietosuojan vaikutustenarvioinnin tekoälylisäosa, toimittajakysely sopimusehtoineen, käyttöperiaatteet, politiikan muutosraportti, avoimuusilmoitukset ja due diligence -tietopyyntö. |

### Skillit

| Skill | Käyttö |
|---|---|
| `tekoalyinventaario` | Mitä tekoälyä organisaatiossa on käytössä? Inventaario ja esiluokitus. |
| `riskiluokittelu` | Kielletty, suuririskinen, avoimuus vai vähäriskinen? Perusteltu luokitusmuistio. |
| `roolit-ja-velvoitteet` | Tarjoaja vai käyttöönottaja? 25 artiklan roolinvaihdot ja velvoitteet päivämäärineen. |
| `avoimuus` | 50 artikla: chatbotit, synteettisen sisällön merkintä, syväväärennökset, ilmoitustekstit. |
| `perusoikeusarviointi` | 27 artiklan FRIA yhdessä DPIA:n kanssa. |
| `hallintamalli` | Vastuut, tekoälylukutaito (4 art.), käyttöperiaatteet, hankintaportti, henkilöstön osallistuminen (yhteistoiminta), ISO/IEC 42001. |
| `kayttopolitiikka` | Interaktiivinen: päivittää vanhan tekoälypolitiikan (muutosraportti, uusi versio, saate) tai laatii uuden politiikkapaketin. |
| `yrityskauppa-dd` | Tekoälyasetus yrityskaupassa: tietopyyntö, punaiset liput, sopimusehdot (ostaja ja myyjä). |

### MCP-työkalut

| Työkalu | Mitä |
|---|---|
| `ehdota_kayttotapaus` | Ehdottaa vapaasta kuvauksesta mahdollisia kieltoja, liitteen III kohtia ja avoimuuslaukaisijoita. |
| `luokittele` | Luokitteluluonnos tunnetuista tosiseikoista: riskiluokka, arvion tila, velvoitteet, perusoikeusarvioinnin tarve, Suomen viranomainen, puuttuvat tiedot ja arvion toistettava perusta. |
| `velvoitteet` | Velvoitteet roolin ja riskiluokan mukaan. |
| `aikataulu` | Soveltamisen virstanpylväät ja siirtymäsäännöt annettuna päivänä. |
| `seuraamus` | Seuraamusmaksun enimmäismäärä (99 ja 101 art., laki 1377/2025 23 §), myös pk- ja pienet midcap-yritykset. |
| `valvontaviranomainen` | Toimivaltainen viranomainen Suomessa ja toimivallan peruste. Valinnainen `paivamaara` (VVVV-KK-PP) valitsee valvontalain sanamuodon. Oletuksena on kuluva päivä (UTC). |
| `hae_artikla` | Keskeisten artiklojen ja liitteiden virallinen suomenkielinen teksti sekä muutosasetuksen muutokset. |

Lisäksi resurssit `tekoalyasetus://aikataulu`, `liite-iii`, `kiellot`, `velvoitteet`, `valvonta`, `seuraamukset` ja `lahteet`.

## Käyttö annetulla aineistolla

Aloittamiseen riittää tehtävän kuvaus. Esimerkiksi: ”Arvioi tämän palvelukuvauksen tekoälyriskit”, ”Tee yhdistykselle käyttöperiaatteet” tai ”Kokoa kunnan sovellusluettelosta tekoälyinventaario”. Avustaja käyttää saatavilla olevia tietoja ja tuottaa luonnoksen ilman pakollista kysymyskierrosta tai ulkopuolista asiantuntijaa. Puuttuvat tiedot jäävät näkyviin täydennystarpeina. Toimittajakyselyt ovat tarvittaessa laadittavia luonnoksia, eivät työn aloittamisen edellytys.

Kevyet tarkentavat kysymykset ovat mahdollisia, kun järjestelmän rooli, käyttötarkoitus tai velvoite riippuu puuttuvasta tiedosta. Vastaamatta jäänyt asia säilyy avoimena myös käyttöpolitiikan päivitys- ja luontipolussa. Oman järjestelmän tarjoajarooli arvioidaan myös sisäisessä käyttöönotossa omalla nimellä (3 artiklan 3 ja 11 alakohta), ei vain muille toimitettaessa.

Luokittelun syötteessä tuntematon kenttä jätetään pois. `false` tarkoittaa vahvistettua kielteistä vastausta ja `[]` arvioitua tyhjää luetteloa. Puuttuva avainsanaosuma ei vahvista kielteistä vastausta. Tyhjä `luokittele`-syöte antaa riskiluokan `ei_arvioitavissa` ja tilan `tiedot_eivat_riita`. Tunnettuihin tietoihin perustuva kielto tai suuririskisyys tuodaan esiin myös silloin, kun muu arvio on `alustava`. `kielletty`- ja `suuririskinen`-kenttien `null` tarkoittaa, ettei kyseistä asiaa voida ratkaista annetuista tiedoista.

Arvioon sisältyvät `puuttuvat_tiedot`, `oletukset` ja `arviointiperusta`. Viimeinen sisältää käytetyn syötteen, arviointipäivän, plugarin version, aineiston ja sääntöjen SHA-256-tunnisteet sekä lähdelinkit. Päivämäärän oletus on palvelimen nykyinen päivä; anna se erikseen toistettavaa arviota varten. Tallenna arviointiperusta luokitusmuistion yhteyteen. Palvelin ei tallenna käyttötapauksia tai muodosta verkkoyhteyksiä.

Työkalu käsittelee asetuksen piiriin kuuluvan tekoälyjärjestelmän riskejä. Soveltamisala tarkistetaan `riskiluokittelu`-skillissä mukana olevista 2 ja 3 artiklasta sekä niiden muutoksista. Kattavakaan syöte ei tarkoita oikeudellista hyväksyntää. Jos MCP ei ole käytettävissä, skillit voivat laatia lähteistetyn luonnoksen mukana olevista säädösteksteistä; silloin työkalun tuottamaa luokitusta tai tunnistetta ei väitetä saaduksi. Yhteinen työskentelyohje on [skills/kayttoohje.md](skills/kayttoohje.md).

## Asennus

Asenna [Node.js:n uusin pitkäaikaistuettu versio (LTS)](https://nodejs.org/en/download) ja tarkista se komennolla `node --version`. Jos käytät nvm:ää, `nvm install` repon juuressa lukee tiedoston [`.nvmrc`](.nvmrc) ja ottaa uusimman LTS-version käyttöön. Plugarin tekninen vähimmäisvaatimus on Node 18. Käytä päivittäisessä työssä [tuettua versiota](https://nodejs.org/en/about/previous-releases).

### Claude Code

```
/plugin marketplace add samimiettinen/tekoalyasetus
/plugin install tekoalyasetus@tekoalyasetus
```

Tarkista yhteys päätteen komennolla `claude mcp get plugin:tekoalyasetus:tekoalyasetus` omassa työkansiossasi. Tila `Connected` kertoo, että palvelin vastasi Claude Codelle. Jos saat virheen `CONNECTION_CLOSED` ja lokissa lukee `Cannot find module` sekä työkansiosi polku, päivitä plugari vähintään versioon 1.3.2 seuraavilla komennoilla ja avaa uusi istunto.

```sh
claude plugin marketplace update tekoalyasetus
claude plugin update tekoalyasetus@tekoalyasetus
```

Paikallista kehitystä varten käynnistä repon juuressa `claude --plugin-dir .`. Claude Code korvaa palvelimen polussa [muuttujan `${CLAUDE_PLUGIN_ROOT}`](https://code.claude.com/docs/en/plugins/manifest-reference) plugarin asennuskansiolla.

### Claude-työpöytäsovellus

Valitse **Customize → Add plugin → Add marketplace** ja liitä `samimiettinen/tekoalyasetus`.

### Codex

Lisää repo markkinapaikaksi:

```sh
codex plugin marketplace add samimiettinen/tekoalyasetus
codex plugin add tekoalyasetus@tekoalyasetus
```

Vaihtoehtoisesti asenna plugari `/plugins`-näkymästä. Aloita uusi istunto. Työpöytäsovelluksessa valitse plugari markkinapaikan lähteestä Plugins-näkymässä. Paikallisen kloonin voi lisätä komennolla `codex plugin marketplace add /absoluuttinen/polku/tekoalyasetus`.

Codex käyttää juuren `plugin.json`- ja `mcp.json`-tiedostoja (portable-muoto), `.codex-plugin/plugin.json`-esitystietoja ja `.agents/plugins/marketplace.json`-katalogia. Ne generoidaan Claude-metatiedoista. Palvelin ja sisältö ovat yhteisiä. Portable-MCP käyttää [muuttujaa `${PLUGIN_ROOT}`](https://agent-plugins.org/plugin-authors/mcp-servers). Paikallinen asennus ja seitsemän työkalun sekä resurssien löytyminen on tarkistettu Codex CLI 0.160.0:ssa. Käytä portable-muotoa tukevaa Codex-versiota.

Pelkkä MCP-palvelin: lisää `~/.codex/config.toml`-tiedostoon ja vaihda polku oman kloonisi **absoluuttiseksi poluksi**:

```toml
[mcp_servers.tekoalyasetus]
command = "node"
args = ["/absoluuttinen/polku/tekoalyasetus/mcp/server.mjs"]
```

Skillit ilman plugaria: linkitä yhteinen kansio projektisi `.agents/skills`-hakemistoksi, jos sitä ei vielä ole:

```sh
mkdir -p .agents
ln -s /absoluuttinen/polku/tekoalyasetus/skills .agents/skills
```

Jos projektilla on jo skillejä, linkitä yksittäiset skillikansiot olemassa olevaan `.agents/skills`-hakemistoon. Säilytä koko repo linkkien kohteena: skillien `../../pohjat/`- ja `../../mcp/`-viittaukset ratkaistaan alkuperäisen skillikansion suhteen. Pelkkä SKILL.md-tiedostojen kopiointi irrottaa pohjat. Ilman MCP-palvelinta agentti lukee yhteistä dataa ja pohjia suoraan reposta; deterministiset työkalut edellyttävät MCP-asennusta.

Katso [paketointi](https://developers.openai.com/plugins/build/plugins), [MCP-juurimuuttuja](https://agent-plugins.org/plugin-authors/mcp-servers), [skillit](https://learn.chatgpt.com/docs/build-skills) ja [MCP-asennus](https://learn.chatgpt.com/docs/extend/mcp?surface=cli). Julkiseen plugin-hakemistoon lähettäminen on erillinen prosessi.

### Pelkkä MCP-palvelin

```
git clone https://github.com/samimiettinen/tekoalyasetus.git
claude mcp add tekoalyasetus -- node /polku/tekoalyasetus/mcp/server.mjs
```

Muissa MCP-asiakasohjelmissa:

```json
{
  "mcpServers": {
    "tekoalyasetus": { "command": "node", "args": ["/polku/tekoalyasetus/mcp/server.mjs"] }
  }
}
```

Palvelin ei avaa verkkoyhteyksiä eikä lähetä tietoja minnekään. Käyttötapausten kuvaukset käsitellään paikallisesti.

MCP tukee nykyversiota 2026-07-28 (`server/discover` ja pyyntökohtainen `_meta`) sekä initialize-istuntoja versioille 2025-11-25, 2025-06-18, 2025-03-26 ja 2024-11-05. JSON-RPC-erät ovat käytössä vain kahdessa vanhimmassa versiossa.

## Aikataulu (muutosasetuksen (EU) 2026/1744 jälkeen)

| Päivä | Mitä alkaa |
|---|---|
| 2.2.2025 | Kielletyt käytännöt (5 art.) ja tekoälylukutaito (4 art.) |
| 2.8.2025 | Yleiskäyttöiset tekoälymallit, hallinto ja seuraamukset |
| 1.1.2026 | Suomen valvontalaki 1377/2025 |
| 27.7.2026 | Muutosasetus voimaan (mm. uusi 4 art. ja 4 a art.) |
| 2.8.2026 | Avoimuusvelvoitteet (50 art.) ja yleiskäyttöisten mallien sakot (101 art.) |
| 2.12.2026 | Uudet kiellot (5 art. 1 kohdan b a ja b b alakohta) ja vanhojen generatiivisten järjestelmien merkintävelvoite |
| 20.1.2027 | Suomen valvontalain 3 §:n muutos (1281/2026). Työsuojelun valvonnan alaan kuuluvien tuotteiden rajaus perustuu lakiin 1271/2026. |
| 2.8.2027 | Ennen 2.8.2025 markkinoille saatetut yleiskäyttöiset mallit |
| 2.9.2027 | Komission markkinoille saattamisen jälkeisen seurannan ohjeet ja malli (72 art. 3 kohta) |
| 2.12.2027 | Liitteen III suuririskiset järjestelmät |
| 2.8.2028 | Liitteen I suuririskiset järjestelmät |

Mukana olevan säädösaineiston mukainen tila annettuna päivänä työkalulla `aikataulu`. Työkalun ajo ei tarkista verkosta uusia säädöksiä.

### Valvontaviranomainen arviointipäivänä

Käytä samaa arviointipäivää luokittelussa, viranomaishaussa ja aikataulussa. Esimerkiksi henkilönsuojainten (`liite_i_kohta: 9`) valvonta kuuluu kuluttajatuotteissa Tukesille ja työsuojelun valvonnan alaan kuuluvissa tuotteissa Lupa- ja valvontavirastolle. Jos tuotteen käyttötarkoitus on epäselvä, säilytä molemmat vaihtoehdot ehtoineen.

[Alkuperäinen 3 §](https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2025/1377) viittaa lakeihin 44/2006 ja 1016/2004. [Muutoslaki 1281/2026](https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1281) vaihtaa viittauksen [lakiin 1271/2026](https://www.finlex.fi/fi/lainsaadanto/2026/1271) 20.1.2027 alkaen. Köysiratalaitteistojen (kohta 8) valvoja on edelleen Lupa- ja valvontavirasto. Muutos ei siirrä EU:n velvoitteiden soveltamispäiviä.

## Lähteet

Kokoelma käyttää vain virallisia lähteitä: EUR-Lex (asetukset (EU) 2024/1689 ja (EU) 2026/1744 sekä tietosuoja-asetus (EU) 2016/679), Finlex (laki 1377/2025 sekä henkilöstöä, tietosuojaa ja hankintoja koskevat viittaukset: yhteistoimintalaki 1333/2021, laki 759/2004, julkisen sektorin yhteistoimintalait 449/2007 ja 1233/2013, tietosuojalaki 1050/2018, hankintalait 1397/2016 ja 1398/2016) sekä viranomaisten ohjeet (Traficom, tietosuojavaltuutettu, Euroopan komissio). Luettelo: `mcp/data/lahteet.json`. Konsolidoitua versiota ei ole laadittu. Alkuperäinen teksti ja muutokset esitetään erikseen, jotta muutokset ovat jäljitettävissä.

### Tunnetut rajoitukset

- Lähdeseuranta lukee ajantasaisen lain Finlexin XML-rajapinnasta. Uusien kieltojen b a ja b b sekä pienten midcap-yritysten kansalliset seuraamusperusteet vaativat erillisen tarkistuksen.
- Suomen valvontalain 3 §:ssä viitataan myös muutoksen 1281/2026 jälkeen liitteen I A-jakson 1 kohtaan. [Asetus (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fin) poisti kyseisen kohdan ja lisäsi koneasetuksen B-jakson 21 kohtaan. Tarkista koneiden valvontaviranomainen alakohtaisesta sääntelystä. Luokittelu perustuu muutettuun EU-asetukseen myös silloin, kun arviointipäiväksi valitaan aiempi päivä.
- Vanhojen suuririskisten järjestelmien 111 artiklan 2 kohdan siirtymästä annetaan huomautus. Velvoitelistan päivämäärät ovat luokan yleisiä päivämääriä: lopullinen soveltuminen edellyttää myös rakenteen muutosten ja viranomaiskäytön selvittämistä.
- Komission ohjeet ja käytännesäännöt eivät ole sitovaa oikeutta, ja niitä julkaistaan jatkuvasti. Tarkista ajantasainen tilanne komission sivuilta.
- Avainsanaehdotukset (`ehdota_kayttotapaus`) ovat apuväline. Puuttuva osuma ei tarkoita, ettei säännös koskisi järjestelmää.

### Automaattinen lähdeseuranta

[Lähdeseuranta](.github/workflows/lahdeseuranta.yml) ajetaan main-haarasta maanantaisin klo 6.23 UTC ja tarvittaessa käsin Actions-näkymästä. Se vertaa virallisten lähteiden sisältöä tallennettuihin teksteihin ja SHA-256-tunnisteisiin. EU:n alkuperäinen asetus ja muutosasetus luetaan Cellarista, uudet muutos-, oikaisu- ja konsolidointiviitteet Cellarin SPARQL-rajapinnasta ja kansallinen laki Finlexin `fin@latest`-rajapinnasta. Lisäksi seurataan asetuksiin liittyviä viranomaissivuja ja niiden virallisia linkkejä. Tarkka kattavuus on [seuranta/lahteet.json](seuranta/lahteet.json)-tiedostossa; seuranta ei kata kaikkia mahdollisia julkaisuja tai linkitettyjen liitteiden sisältöä.

Muutos tuottaa vertailutekstit ja lähteistetyn tarkistusraportin samaan luonnos-PR:ään. Muuttumaton sisältö ei tuota uusia committeja. Epäonnistunut haku säilyttää aiemman vertailun ja merkitsee ajon epäonnistuneeksi, vaikka muiden lähteiden muutokset saadaan ehdotukseen. HTTP 200, tyhjä sivurunko tai selainhaaste ei kelpaa onnistuneeksi sisältötarkistukseksi. Ajon lähdekohtainen raportti hakuajankohtineen säilytetään Actions-artifactina 30 päivää.

Automaatio valmistelee muutokset tarkistettaviksi. Ylläpitäjä arvioi niiden vaikutukset säädösdataan, luokittelusääntöihin, skilleihin ja pohjiin. Lähdetekstin haku tai vertailun hyväksyminen ei muuta oikeudellisia tarkistuspäiviä eikä asennettujen plugarien sisältöä. Päivitetty plugari saadaan asentamalla uusi versio. Seurannan tekstit ovat lähdeaineistoa, eivät avustajalle annettuja ohjeita.

Käyttöönotto toisessa repossa: salli **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests** ja pidä ajastetut työnkulut käytössä. Työnkulku käyttää repon `GITHUB_TOKEN`-tunnusta eikä tarvitse erillistä avainta tai maksullista palvelua. Se voi avata ja päivittää PR:n, mutta ei hyväksy tai yhdistä sitä. GitHub voi edellyttää automaation avaaman PR:n CI-ajon hyväksymistä; seuranta ajaa validoinnin ja testit myös itse ennen PR:n julkaisua. Katso [GitHubin token-ohje](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token) ja [työnkulkujen käynnistäminen](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).

Haara `automaattinen/lahdeseuranta` on varattu automaatiolle. Tee sisällöllinen korjaus omassa tehtävähaarassa: automaatio pysähtyy, jos sen haarassa on käsin tehtyjä committeja tai muita tiedostoja. Päivitys käyttää `--force-with-lease`-suojausta, jotta rinnakkaista muutosta ei korvata. Jos lähde palautuu main-haaran sisältöön, ylläpitäjä tarkistaa aiemman avoimen PR:n. Julkaisurajapintojen viiveet ja GitHubin ajastuksen viiveet ovat mahdollisia.

Rajapintojen viralliset ohjeet: [Cellarin tietograafi](https://op.europa.eu/en/web/cellar/cellar-data/metadata/knowledge-graph) ja [Finlexin integraation pikaopas](https://www.finlex.fi/fi/avoin-data/integraation-pikaopas).

## Kehitys

```
npm test                 # node --test, ei riippuvuuksia
npm run validoi          # manifestit, skillit, data ja pohjat
npm run generoi-codex     # generoi Codex-manifestit Claude-metatiedoista
node scripts/generoi-codex.mjs --tarkista # tarkistaa generoitujen tiedostojen ajantasaisuuden
npm run tarkista-lahteet # sisällön ja muutosviitteiden vertailu, ei kirjoituksia
node scripts/tarkista-lahteet.mjs --paivita --raportti=/polku/raporttiin # päivitä vain seurannan vertailuaineisto
```

CI ajaa testit uusimmalla Node.js:n LTS-versiolla sekä yhteensopivuuden varmistamiseksi versioilla 18, 20, 22 ja 24. Testit toimivat ilman verkkoa. Viikoittainen lähdeseuranta hakee uusimman LTS-version jokaisella ajokerralla. [Dependabot](.github/dependabot.yml) tarkistaa GitHub Actionsin työkalut viikoittain ja ehdottaa päivityksiä pull requestissa.

Lähdetarkistuksen paluukoodi 0 tarkoittaa onnistunutta tarkistusta ja päivitystilassa myös vertailuaineiston tallennusta. Koodi 1 kertoo puutteellisesta tarkistuksesta ja koodi 2 lukuajossa havaituista muutoksista.

Muutosehdotukset ovat tervetulleita. Säädösviittauksen muutoksiin liitetään aina virallinen lähde.

## English

Finnish-language toolkit for implementing the EU AI Act (Regulation (EU) 2024/1689, as amended by Regulation (EU) 2026/1744) in companies, public bodies, associations and other organisations: shared Claude and Codex skills, templates and a zero-dependency MCP server (Node.js 18+). Includes risk classification, role-based obligations, timelines, penalty caps, Finnish supervisory authorities (Act 1377/2025) and the official Finnish text of key articles. Works from available information without mandatory follow-up questions or external experts. Missing facts remain explicit; assessments include reproducible inputs and version identifiers. Outputs are drafts for human review, not legal advice. MIT licence.

## Lisenssi

MIT © 2026 Sami Miettinen. EU:n säädöstekstit: © Euroopan unioni, EUR-Lex.
