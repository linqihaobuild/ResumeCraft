#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

function load(p){ return readFileSync(resolve(p), 'utf8'); }
function score(line, jd){
  const words = jd.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const l = line.toLowerCase();
  return words.reduce((acc,w)=> acc + (l.includes(w)?1:0), 0);
}
function dedupeKeepOrder(arr){
  const seen = new Set();
  const out = [];
  for(const x of arr){ if(!seen.has(x)){ seen.add(x); out.push(x);} }
  return out;
}
export function craft(profile, jd){
  const header = `# ${profile.name}\n\n${profile.title}${profile.location ? ' | ' + profile.location : ''}\nEmail: ${profile.email}${profile.website ? ' | ' + profile.website : ''}`;
  const skills = `\n\n## Skills\n${dedupeKeepOrder(profile.skills).join(', ')}`;
  const exp = ['\n\n## Experience'];
  for(const e of (profile.experience || [])){
    const bullets = e.highlights
      .map(h=>({ h, s: score(h, jd)}))
      .sort((a,b)=> b.s-a.s)
      .slice(0,5)
      .map(x=>`- ${x.h}`)
      .join('\n');
    exp.push(`\n### ${e.role} — ${e.company} (${e.years})\n${bullets}`);
  }
  return [header, skills, exp.join('\n')].join('\n');
}

function main(){
  const [,, profilePath, jdPath, outPath='resume.md'] = process.argv;
  if(!profilePath || !jdPath){
    console.error('Usage: resumecraft <profile.json> <job.txt> [out.md]');
    process.exit(2);
  }
  const profile = JSON.parse(load(profilePath));
  const jd = load(jdPath);
  const md = craft(profile, jd);
  writeFileSync(resolve(outPath), md);
  console.log(`Wrote ${outPath}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
