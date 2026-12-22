import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const timestampPattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;
const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const hasText = value => typeof value === 'string' && value.trim().length > 0;

function timestamp(value) {
  const match = typeof value === 'string' && timestampPattern.exec(value);
  if (!match) return NaN;
  const [, year, month, day, hour, minute, second = '00'] = match;
  const calendar = new Date(0);
  calendar.setUTCFullYear(Number(year), Number(month) - 1, Number(day));
  if (calendar.getUTCMonth() + 1 !== Number(month) || calendar.getUTCDate() !== Number(day)
      || Number(hour) > 23 || Number(minute) > 59 || Number(second) > 59) return NaN;
  return Date.parse(value);
}

function isWebUrl(value) {
  if (!hasText(value)) return false;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateEdition(data, now = Date.now()) {
  if (!isObject(data)) return ['edition.json must contain a JSON object.'];
  const errors = [];
  function checkTime(field, value, latest, latestLabel) {
    const time = timestamp(value);
    if (!Number.isFinite(time)) errors.push(field + ' must be an ISO timestamp with Z or an explicit time offset.');
    else if (time > latest) errors.push(field + ' is later than ' + latestLabel + '.');
    return time;
  }

  if (!['morning', 'evening'].includes(data.edition)) errors.push('edition must be morning or evening.');
  const editionTime = checkTime('updatedAt', data.updatedAt, now, 'the current time');
  if (!Array.isArray(data.stories) || data.stories.length !== 4) {
    errors.push('A published edition must contain exactly four stories.');
  }
  const ids = new Set();
  for (const [i, story] of (Array.isArray(data.stories) ? data.stories : []).entries()) {
    const label = 'stories[' + i + ']';
    if (!isObject(story)) { errors.push(label + ' must be an object.'); continue; }
    if (typeof story.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(story.id)) {
      errors.push(label + '.id must be a lowercase slug.');
    } else if (ids.has(story.id)) errors.push(label + '.id duplicates ' + story.id + '.');
    ids.add(story.id);
    for (const field of ['topic', 'headline', 'summary', 'impact', 'detail']) {
      if (!hasText(story[field])) errors.push(label + '.' + field + ' must contain text.');
    }
    if (!isObject(story.zh)) errors.push(label + '.zh must contain Simplified Chinese translations.');
    else for (const field of ['topic', 'headline', 'summary', 'impact', 'detail']) {
      if (!hasText(story.zh[field]) || !/\p{Script=Han}/u.test(story.zh[field])) errors.push(label + '.zh.' + field + ' must contain Chinese text.');
    }
    const storyTime = checkTime(label + '.updatedAt', story.updatedAt, editionTime, 'the edition update');
    if (!Array.isArray(story.sources) || !story.sources.length) {
      errors.push(label + '.sources must include a source.'); continue;
    }
    for (const [j, source] of story.sources.entries()) {
      const sourceLabel = label + '.sources[' + j + ']';
      if (!isObject(source)) { errors.push(sourceLabel + ' must be an object.'); continue; }
      if (!hasText(source.name)) errors.push(sourceLabel + '.name must name the publisher.');
      if (!isWebUrl(source.url)) errors.push(sourceLabel + '.url must be a public HTTP(S) URL without credentials.');
      if (source.publishedAt !== undefined) {
        const published = source.publishedAt;
        if (typeof published === 'string' && dateOnlyPattern.test(published)) {
          if (!Number.isFinite(timestamp(published + 'T00:00:00Z'))) {
            errors.push(sourceLabel + '.publishedAt must be a valid calendar date.');
          } else if (Number.isFinite(storyTime)) {
            // A publisher across the date line can already be a day ahead of Calgary.
            const latestLocalDay = new Date(storyTime + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
            if (published > latestLocalDay) errors.push(sourceLabel + '.publishedAt is later than the story update in every time zone.');
          }
        } else {
          checkTime(sourceLabel + '.publishedAt', published, storyTime, 'the story update');
        }
      }
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const input = process.argv[2] ?? new URL('./edition.json', import.meta.url);
    const edition = JSON.parse(await readFile(input, 'utf8'));
    const errors = validateEdition(edition);
    if (errors.length) throw new Error(errors.join('\n'));
    console.log('Four stories validated. No files changed.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
