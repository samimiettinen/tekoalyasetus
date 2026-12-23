import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aikajana, tanaan } from '../mcp/lib/aikataulu.mjs';
import { haeValvonta } from '../mcp/lib/haut.mjs';
import { luokittele } from '../mcp/lib/luokittelu.mjs';

const tuote = (saados_kohta, paivamaara) => luokittele({
  paivamaara, rooli: 'tarjoaja',
  liite_i: { saados_kohta, tuote_tai_turvakomponentti: true, kolmannen_osapuolen_arviointi: true }
});
const hae = (liite_i_kohta, paivamaara) => haeValvonta({ liite_i_kohta, paivamaara }).liite_i;

test('henkilönsuojainten toimivaltaperuste vaihtuu 20.1.2027 vain työsuojelun osalta', () => {
  const ennen = hae(9, '2027-01-19');
  const voimaan = hae(9, '2027-01-20');
  assert.match(ennen.viranomainen, /Tukes .*kuluttaja.*Lupa- ja valvontavirasto .*työsuojelun/);
  assert.equal(ennen.viranomainen, voimaan.viranomainen);
  assert.match(ennen.peruste, /44\/2006 ja 1016\/2004/);
  assert.doesNotMatch(ennen.peruste, /12(71|81)\/2026/);
  assert.match(voimaan.peruste, /1281\/2026.*1271\/2026/);
  assert.doesNotMatch(voimaan.peruste, /44\/2006|1016\/2004/);
  assert.deepEqual(hae(9, '2027-01-21'), voimaan);
  assert.deepEqual(hae(9, '2027-01-19'), ennen);
});

test('köysiratalaitteistojen valvonta ei edellytä tuotekohtaista työsuojelurajausta', () => {
  const rivi = hae(8, '2027-01-20');
  assert.match(rivi.viranomainen, /^Lupa- ja valvontavirasto/);
  assert.match(rivi.peruste, /1281\/2026/);
  assert.doesNotMatch(rivi.peruste, /1271\/2026/);
  assert.deepEqual(hae(4, '2027-01-19'), hae(4, '2027-01-20'));
});

test('viranomaiset ja perusteet täsmäävät koko luettelossa, yksittäishaussa ja luokittelussa', () => {
  for (const paiva of ['2027-01-19', '2027-01-20', '2028-08-02']) {
    const kaikki = haeValvonta({ paivamaara: paiva }).liite_i;
    assert.equal(kaikki.length, 12);
    for (let kohta = 2; kohta <= 12; kohta++) {
      const rivi = hae(kohta, paiva);
      assert.deepEqual(kaikki.find((r) => r.saados.startsWith(kohta + ' ')), rivi);
      const arvio = tuote(kohta, paiva);
      assert.deepEqual(arvio.valvova_viranomainen_suomessa, [{ nimi: rivi.viranomainen, peruste: rivi.peruste, syy: 'liite I' }]);
      assert.equal(arvio.riskiluokka, 'suuririskinen');
      assert.deepEqual(arvio.suuririskisyyden_perusteet, [{ peruste: 'liite_i', sovelletaan: '2028-08-02' }]);
    }
  }
  assert.ok(tuote(9, '2027-01-20').arviointiperusta.lahteet.some((l) => l.url.endsWith('/saadoskokoelma/2026/1281')));
  const avoin = tuote(undefined, '2027-01-20');
  assert.ok(avoin.puuttuvat_tiedot.some((p) => p.kentta === 'liite_i.saados_kohta'));
  assert.doesNotMatch(avoin.valvova_viranomainen_suomessa[0].nimi, /Tukes|Lupa- ja valvontavirasto/);
});

test('kansallinen viittaus koneisiin ei palauta poistettua A-jakson 1 kohtaa', () => {
  assert.match(hae(1, '2026-07-26').viranomainen, /Tukes/);
  assert.match(hae(1, '2026-07-27').peruste, /B-jakson 21/);
  assert.match(hae(1, '2027-01-20').peruste, /B-jakson 21.*1281\/2026/);
  for (const kohta of [1, 21]) {
    const arvio = tuote(kohta, '2027-01-20');
    assert.deepEqual(arvio.suuririskisyyden_perusteet, []);
    assert.deepEqual(arvio.valvova_viranomainen_suomessa, []);
  }
});

test('valvontalaki on voimassa vasta 1.1.2026 ja oletuspäivä säilyy', () => {
  const haku = haeValvonta({ liite_i_kohta: 9, paivamaara: '2025-12-31' });
  assert.equal(haku.tila, 'tulossa');
  assert.equal(haku.liite_i, undefined);
  const arvio = tuote(9, '2025-12-31');
  assert.deepEqual(arvio.valvova_viranomainen_suomessa, []);
  assert.ok(arvio.huomiot.includes(haku.huomiot[0]));
  assert.match(hae(9, '2026-01-01').peruste, /1016\/2004/);
  assert.deepEqual(haeValvonta(), haeValvonta({ paivamaara: tanaan() }));
});

test('valvontalain muutos näkyy liitteen I toimijoiden aikajanalla', () => {
  const paivamaara = '2027-01-19';
  const seuraava = aikajana({ paivamaara, rooli: 'tarjoaja' }).seuraava_virstanpylvas;
  assert.equal(seuraava.pvm, '2027-01-20');
  assert.equal(seuraava.paivia_jaljella, 1);
  assert.equal(aikajana({ paivamaara, rooli: 'gpai_tarjoaja' }).seuraava_virstanpylvas.pvm, '2027-08-02');
});
