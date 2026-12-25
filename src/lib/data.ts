import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { root } from './root.mjs';
import { dataSchemas } from './schemas.mjs';

const read = (name: string) => parse(readFileSync(`${root}/data/${name}.yaml`, 'utf8'));

export const site = dataSchemas.site.parse(read('site'));
export const text = dataSchemas.text.parse(read('text'));
export const skills = dataSchemas.skills.parse(read('skills'));
export const hasResume = existsSync(`${root}/public/files/resume.pdf`);

export const label = (key: string) => (text.labels as Record<string, string>)[key];
