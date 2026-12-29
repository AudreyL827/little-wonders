/* Same scene functions in offline Canvas. Native 2x export, deterministic, batchable. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createCanvas}=require('@napi-rs/canvas'),{spawn}=require('node:child_process'),{once}=require('node:events');
const root=path.resolve(__dirname,'..'),args=process.argv.slice(2),id=args[0];
if(!/^0[1-8]-[a-z-]+$/.test(id||''))throw Error('Usage: node tools/render.cjs 02-make-a-wish [--preview|--frames|output.mp4]');
const S=Number(process.env.RENDER_SCALE||2),W=720*S,H=960*S;
if(![1,2,3].includes(S))throw Error('RENDER_SCALE must be 1, 2, or 3');
const stage=createCanvas(W,H),dummy=()=>({addEventListener(){},setAttribute(){},value:'',textContent:''});
stage.addEventListener=()=>{};
const elements={stage,seek:dummy(),time:dummy(),play:dummy(),sound:dummy(),restart:dummy()};
const window={rainRenderScale:S},document={createElement(){return createCanvas(1,1)},getElementById(id){return elements[id]},addEventListener(){}};
const ctx=vm.createContext({window,document,performance,requestAnimationFrame(){},Math,console});
const dir=path.join(root,'episodes',id);
function run(f){vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});}
if(id.startsWith('01')){const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');for(const m of html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)){if(/rainRenderScale=1/.test(m[1]))continue;vm.runInContext(m[1],ctx);}}
else {for(const f of ['fibre-engine.js','scene-tools.js'])run(path.join(root,'engine',f));run(path.join(dir,'scene.js'));run(path.join(root,'engine','player.js'));}
const player=window.episodePlayer||window.rainStudy;if(!player?.ready)throw Error('Player failed to initialize');
const shots={'01-rain-study':4.7,'02-make-a-wish':3.9,'03-cup-of-moonlight':5.1,'04-paper-boat':3.75,'05-between-the-pages':4.6,'06-midnight-music-box':5.0,'07-ocean-of-stars':4.7,'08-a-little-light':3.55};
function preview(t,filename){player.renderAt(t);const thumb=createCanvas(360,480),g=thumb.getContext('2d');g.drawImage(stage,0,0,360,480);fs.writeFileSync(filename,thumb.toBuffer('image/jpeg',88));}
(async()=>{
 if(args[1]==='--preview'){preview(shots[id],path.join(dir,'preview.jpg'));console.log(id,'preview',shots[id]);return;}
 if(args[1]==='--audit'){for(const t of [0,.65,1.5,2.4,3.2,4.1,5.2,6.4,7.5,player.duration-.05]){player.renderAt(Math.min(t,player.duration-.001));}console.log(id,'10 timeline samples OK');return;}
 if(args[1]==='--frames'){for(const t of [1,shots[id],player.duration-.7]){player.renderAt(t);fs.writeFileSync(path.join(dir,'test-'+t+'.png'),stage.toBuffer('image/png'));}console.log(id,'keyframes OK');return;}
 const fps=60,frames=Math.round(player.duration*fps),first=Number(process.env.FRAME_START||0),last=Number(process.env.FRAME_END||frames),out=args[1]||path.join(dir,'animation.mp4');
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r',String(fps),'-i','pipe:0','-an','-c:v','libx264','-crf','12','-preset','veryfast','-tune','grain','-threads','3','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-y',out],{stdio:['pipe','inherit','inherit']});
 for(let i=first;i<last;i++){player.renderAt(i/fps);const data=Buffer.from(stage.getContext('2d').getImageData(0,0,W,H).data);if(!ff.stdin.write(data))await once(ff.stdin,'drain');if(i%12===0&&global.gc)global.gc();if(i%60===0)console.log(id,i,'/',frames);}
 ff.stdin.end();const [code]=await once(ff,'close');if(code!==0)throw Error('FFmpeg failed');console.log('Exported',out);
})().catch(e=>{console.error(e);process.exit(1)});
