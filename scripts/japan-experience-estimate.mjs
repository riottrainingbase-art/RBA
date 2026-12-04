import {readFileSync} from 'node:fs';
import {estimate} from '../lib/japan-experience-quote.mjs';
if (process.argv.length !== 3) {
  console.error('Usage: node scripts/japan-experience-estimate.mjs /path/to/private-case.json');
  process.exitCode=2;
} else {
  try {const q=estimate(JSON.parse(readFileSync(process.argv[2],'utf8')));console.log(JSON.stringify(q,null,2));if(!q.readyForInternalReview)process.exitCode=1;}
  catch(e){console.error(e.message);process.exitCode=2;}
}
