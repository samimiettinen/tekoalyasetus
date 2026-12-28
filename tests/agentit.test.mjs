import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ehdota } from '../mcp/lib/haku.mjs';

const kentat = (kuvaus) => ehdota({ kuvaus }).ehdotetut_muut_kentat.map((x) => x.kentta);

test('ehdota: ihmisten kanssa viestivä agentti nostaa vuorovaikutuksen tarkistettavaksi', () => {
  for (const kuvaus of [
    'Agentti vastaa ihmisille ryhmäkeskustelussa ja tallentaa viestit arkistoon',
    'Agentti lähettää viestejä ja jakaa töitä toisille agenteille itsenäisesti',
    'Agentti asioi ulkopuolisten kanssa ja lähettää sähköposteja vastuuhenkilön puolesta',
    'AI agent that sends messages to customers'
  ]) assert.ok(kentat(kuvaus).includes('vuorovaikutus'), kuvaus);
});

test('ehdota: äänen kloonaus nostaa synteettisen sisällön ja syväväärennöksen tarkistettavaksi', () => {
  for (const kuvaus of ['Agentti kloonaa puhujan äänen podcastiin', 'Voice cloning for a podcast']) {
    assert.ok(kentat(kuvaus).includes('synteettinen_sisalto'), kuvaus);
    assert.ok(kentat(kuvaus).includes('syvavaarennos'), kuvaus);
  }
});

test('ehdota: taustalla toimiva agentti ei yksin ehdota vuorovaikutusta', () => {
  assert.ok(!kentat('Agentti järjestää tiedostot kansioihin yöllä').includes('vuorovaikutus'));
});
