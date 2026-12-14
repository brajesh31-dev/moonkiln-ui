import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdir,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import {tmpdir} from 'node:os';

const root=fileURLToPath(new URL('../',import.meta.url));
const out=resolve(process.argv[2]||join(root,'artifacts'));
await mkdir(out,{recursive:true});
const cache=await mkdtemp(join(tmpdir(),'moonkiln-npm-cache-'));
const results=[];
try{
 for(const leaf of ['.','glaze-pull','kiln-damper','moon-press','ink-rinse']){
  const [packed]=JSON.parse(execFileSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',out],{cwd:join(root,leaf),encoding:'utf8',env:{...process.env,npm_config_cache:cache}}));
  if(!/^[\w.-]+\.tgz$/.test(packed.filename))throw Error('Unexpected package path');
  const bytes=await readFile(join(out,packed.filename));
  results.push(createHash('sha256').update(bytes).digest('hex')+'  '+packed.filename);
 }
 await writeFile(join(out,'SHA256SUMS'),results.sort().join('\n')+'\n');
}finally{await rm(cache,{recursive:true,force:true})}
console.log('Packed and checksummed '+results.length+' packages.');
