import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const schema = readFileSync(new URL('../../data/schema.sql', import.meta.url), 'utf8');
const api = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');

test('le schéma contient la table des objectifs annuels', () => {
  assert.match(schema, /CREATE TABLE IF NOT EXISTS objectifs_annuels/);
  assert.match(schema, /UNIQUE \(annee, type_travail\)/);
});

test('l’objectif DMI par défaut est 12 par an', () => {
  assert.match(schema, /WHEN 'DMI' THEN 12/);
});

test('l’API expose l’objectif unitaire et le total par sociétés', () => {
  assert.match(api, /objectif_unitaire: parSociete/);
  assert.match(api, /const objectif = parSociete \* nbSocietes/);
});

test('le réalisé compte les documents déposés (pièces + reçus)', () => {
  assert.match(api, /FROM pieces_justificatives[\s\S]*WHERE strftime\('%Y', uploaded_at\) = \?/);
  assert.match(api, /SELECT id, type_travail FROM recues[\s\S]*WHERE strftime\('%Y', created_at\) = \?/);
  assert.match(api, /const realise = documentsMap\.get\(type\) \?\? 0/);
});

test('l’API lit et écrit les objectifs, avec audit expert', () => {
  assert.match(api, /path === '\/api\/objectifs' && method === 'GET'/);
  assert.match(api, /path === '\/api\/objectifs' && method === 'PUT'/);
  assert.match(api, /'modification_objectifs'/);
  assert.match(api, /actor\?\.role !== 'admin'/);
});

test('l’API expose les PDF des reçus pour l’avancement de chaque dossier', () => {
  assert.match(api, /AS nb_recues_pdf/);
  assert.match(api, /path === '\/api\/travaux' && method === 'GET'/);
});
