const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.argv[2]||path.resolve(root,'../little-wonders-gallery.html'),read=f=>fs.readFileSync(f,'utf8');
const episodes={};let gallery=read(path.join(root,'index.html'));
for(const id of fs.readdirSync(path.join(root,'episodes')).sort()){
 const dir=path.join(root,'episodes',id);
 let html=read(path.join(dir,'index.html')).replace(/href="\.\.\/\.\.\/index\.html"/,'href="#" onclick="parent.postMessage(\'little-wonders:close\',\'*\');return false"');
 html=html.replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,src)=>'<style>'+read(path.resolve(dir,src))+'</style>');
 html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,src)=>'<script>'+read(path.resolve(dir,src))+'</script>');
 episodes[id]=html;
 gallery=gallery.replace('src="episodes/'+id+'/preview.jpg"','src="data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,'preview.jpg')).toString('base64')+'"');
}
gallery=gallery.replace('</body>',`<style>#episode-frame{position:fixed;inset:0;border:0;width:100vw;height:100%;z-index:100;background:#080c1b}body:has(#episode-frame:not([hidden])){overflow:hidden}</style><iframe id="episode-frame" title="Animation player" allow="autoplay" hidden></iframe><script>const episodes=${JSON.stringify(episodes).replace(/</g,'\\u003c')};const frame=document.getElementById('episode-frame');let previous=null;function closeEpisode(){frame.hidden=true;frame.removeAttribute('srcdoc');previous?.focus()}document.querySelectorAll('.tile').forEach(tile=>tile.addEventListener('click',e=>{e.preventDefault();previous=tile;frame.srcdoc=episodes[tile.getAttribute('href').split('/')[1]];frame.hidden=false;frame.focus()}));window.addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='little-wonders:close')closeEpisode()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!frame.hidden)closeEpisode()});</script></body>`);
fs.writeFileSync(out,gallery);console.log('Wrote standalone',out);
