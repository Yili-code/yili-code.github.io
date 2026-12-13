import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { achievements, airflow, categories, profile, projectRepository, projects, statuses } from '../src/data.ts';

function bilingual(value, field) {
  assert.equal(value.length, 2, field);
  assert.ok(value.every(text => text.trim()), field);
}
function https(value) {
  assert.equal(new URL(value).protocol,'https:');
}
const slugs = new Set();
for (const project of projects) {
  assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(!slugs.has(project.slug), project.slug);
  slugs.add(project.slug);
  assert.ok(categories.some(([category]) => category === project.category), project.category);
  assert.ok(statuses.some(([status]) => status === project.status), project.status);
  for(const key of ['summary','problem','approach','contribution','result']) bilingual(project[key],project.slug+'.'+key);
  if (project.image) {
    await access('public/images/'+project.image);
    bilingual(project.alt, project.slug+'.alt');
  }
  https(projectRepository(project));
  if (project.evidence) https(project.evidence);
  if (project.demo) https(project.demo);
}
for (const item of achievements) {
  bilingual(item.name,'achievement name');
  bilingual(item.status,'achievement status');
  bilingual(item.description,'achievement description');
  if (item.url) https(item.url);
}
for (const field of ['title','introduction','school']) bilingual(profile[field],field);
https(profile.github);
https(airflow.url);
console.log('Validated bilingual content, project slugs, categories, status values, images and source URL schemes.');
