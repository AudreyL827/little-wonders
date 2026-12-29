const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
for(const id of fs.readdirSync(path.join(root,'episodes')).sort()){
 const r=spawnSync(process.execPath,[path.join(__dirname,'render.cjs'),id,'--preview'],{stdio:'inherit',env:{...process.env,RENDER_SCALE:'1'}});
 if(r.status!==0)process.exit(1);
}
