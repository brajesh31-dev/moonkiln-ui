import {execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {test} from 'node:test';

const components=['glaze-pull','kiln-damper','moon-press','ink-rinse'];
const prefix='@brajesh31-dev/moonkiln-ui';

test('glaze snapping is bounded and responds to release velocity',async()=>{
 globalThis.HTMLElement=class{};
 globalThis.customElements={get:()=>true};
 const {snapGlaze}=await import('../glaze-pull/glaze-pull.js');
 assert.equal(snapGlaze(42),40);
 assert.equal(snapGlaze(42,.5),70);
 assert.equal(snapGlaze(42,-.5),10);
 assert.equal(snapGlaze(75,100),100);
 assert.equal(snapGlaze(25,-100),0);
});

test('gallery and isolated demo scripts point to the intended entry points',async()=>{
 const html=await readFile('index.html','utf8');
 for(const id of components){
  assert.match(html,new RegExp('<moonkiln-'+id+'>'));
  const page=await readFile(id+'/index.html','utf8');
  assert.match(page,new RegExp('src="\\./'+id+'\\.js"'));
  assert.equal((page.match(/<moonkiln-/g)||[]).length,1);
 }
});

test('five packs install offline and register their intended tags',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'moonkiln-pack-test-'));
 const npm=(args,cwd)=>execFileSync('npm',args,{cwd,encoding:'utf8',env:{...process.env,npm_config_cache:join(dir,'cache'),npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false'}});
 try{
  execFileSync(process.execPath,['scripts/package.mjs',dir],{stdio:'pipe',env:{...process.env,npm_config_cache:join(dir,'cache'),npm_config_offline:'true'}});
  const manifest=(await readFile(join(dir,'SHA256SUMS'),'utf8')).trim().split('\n');
  assert.equal(manifest.length,5);
  for(const [i,id] of ['.',...components].entries()){
   const packageDir=id==='.'?'.':id;
   const pkg=JSON.parse(await readFile(resolve(packageDir,'package.json'),'utf8'));
   assert.equal(pkg.name,id==='.'?prefix:prefix+'-'+id);
   const tarball=manifest.map(line=>line.split('  ')[1]).find(name=>name===pkg.name.slice(1).replace('/','-')+'-'+pkg.version+'.tgz');
   assert.ok(tarball);
   const app=await mkdtemp(join(dir,'app-'));
   await writeFile(join(app,'package.json'),JSON.stringify({name:'moonkiln-check-'+i,private:true,type:'module'}));
   npm(['install','--offline','--ignore-scripts','--no-save',join(dir,tarball)],app);
   const source='globalThis.HTMLElement=class {}; const tags=new Map(); globalThis.customElements={get:n=>tags.get(n),define:(n,c)=>tags.set(n,c)}; await import('+JSON.stringify(pkg.name)+'); console.log(JSON.stringify([...tags.keys()].sort()));';
   const result=JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',source],{cwd:app,encoding:'utf8'}));
   assert.deepEqual(result,(id==='.'?components:[id]).map(n=>'moonkiln-'+n).sort());
  }
 }finally{await rm(dir,{recursive:true,force:true})}
});
