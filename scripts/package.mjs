import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const out=resolve(process.argv[2]||join(root,'artifacts'));
await mkdir(out,{recursive:true});
const results=[];
for(const leaf of ['.','glaze-pull','kiln-damper','moon-press','ink-rinse']){
 const [packed]=JSON.parse(execFileSync('npm',['pack','--json','--pack-destination',out],{cwd:join(root,leaf),encoding:'utf8'}));
 if(!/^[\w.-]+\.tgz$/.test(packed.filename))throw Error('Unexpected package path');
 const bytes=await readFile(join(out,packed.filename));
 results.push(createHash('sha256').update(bytes).digest('hex')+'  '+packed.filename);
}
await writeFile(join(out,'SHA256SUMS'),results.sort().join('\n')+'\n');
console.log('Packed and checksummed '+results.length+' packages.');
