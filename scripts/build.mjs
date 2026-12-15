import {cp,mkdir,rm,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const site=join(root,'dist');
const commit=process.env.GITHUB_SHA || execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
if(!/^[\da-f]{40}$/.test(commit))throw Error('Expected a full source commit SHA');
await rm(site,{force:true,recursive:true});
await mkdir(site,{recursive:true});
for(const path of ['index.html','moonrise.svg','gallery.css','moonkiln-ui.js','glaze-pull','kiln-damper','moon-press','ink-rinse','llm.txt','llms.txt','LICENSE','NOTICE','README.md','CONTRIBUTING.md','SECURITY.md','CHANGELOG.md','PHASES.md','docs']){
 await cp(join(root,path),join(site,path),{recursive:true});
}
await writeFile(join(site,'version.json'),JSON.stringify({commit})+'\n');
console.log('Built four standalone demos and gallery for '+commit);
