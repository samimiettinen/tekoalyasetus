// Sama kansallinen säädösversio viranomaishaussa ja luokittelussa.
import { valvonta } from './data.mjs';
import { virstanpylvas } from './aikataulu.mjs';

const tuotteet = new Map(valvonta.liite_i.map((rivi) => [Number.parseInt(rivi.saados, 10), rivi]));
const { tyosuojelu } = valvonta;
const alku = virstanpylvas('kansallinen_laki').pvm;
const muutos = virstanpylvas(tyosuojelu.virstanpylvas).pvm;

export function valvontalainRajaus(paiva) {
  if (paiva < alku) return `Laki 1377/2025 tulee voimaan ${alku}. Sen perusteella ei voi nimetä valvojaa arviointipäivälle.`;
}

export function valvojaLiiteI(kohta, paiva) {
  const rivi = tuotteet.get(kohta);
  if (!rivi || !tyosuojelu.kohdat.includes(kohta) || paiva < alku) return rivi;
  const muutettu = paiva >= muutos;
  const koneet = kohta === 1;
  const tiedot = koneet && paiva < virstanpylvas('omnibus_voimaan').pvm
    ? { ...rivi, ...tyosuojelu.koneet_ennen_muutosasetusta } : rivi;
  const perusteet = [tiedot.peruste];
  if (muutettu) perusteet.push(`Laki ${tyosuojelu.muutoslaki} muutti 3 §:n 1 momentin 4 kohtaa.`);
  if (tyosuojelu.ehdolliset_kohdat.includes(kohta)) {
    perusteet.push(muutettu ? tyosuojelu.muutettu : tyosuojelu.alkuperainen);
  }
  return { ...tiedot, peruste: perusteet.join(' ') };
}

export function kaikkiValvojatLiiteI(paiva) {
  return Array.from(tuotteet.keys(), (kohta) => valvojaLiiteI(kohta, paiva));
}
