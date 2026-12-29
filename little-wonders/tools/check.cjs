const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const files=[...fs.readdirSync(path.join(root,'engine')).filter(x=>x.endsWith('.js')).map(x=>path.join(root,'engine',x)),...fs.readdirSync(path.join(root,'episodes')).filter(x=>!x.startsWith('01')).map(x=>path.join(root,'episodes',x,'scene.js'))];
for(const f of files){const r=spawnSync(process.execPath,['--check',f],{stdio:'inherit'});if(r.status!==0)process.exit(1);}
console.log('All shared code and scene modules passed syntax checks.');
