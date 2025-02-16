import { craft } from '../src/cli.js';
const profile = {
  name: 'Alex Doe', title: 'Software Engineer', location: 'Remote',
  email: 'alex@example.com', website: 'alex.dev',
  skills: ['JS','Node','React','SQL','Node'],
  experience: [{ role:'Engineer', company:'Acme', years:'2022-2024', highlights:['Built APIs','Improved tests','Shipped features']}]
};
const jd = 'Looking for engineer with APIs and tests';
const out = craft(profile, jd);
if(!out.includes('## Skills')||!out.includes('## Experience')){
  throw new Error('missing sections');
}
console.log('ok');
