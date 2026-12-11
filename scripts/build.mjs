// Cache external photographs during Vercel build, retaining original URLs if any download fails.
import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';import vm from 'node:vm';
const root=new URL('../',import.meta.url);const path=s=>new URL(s,root);const src=await readFile(path('assets/js/data.js'),'utf8');
const data=vm.runInNewContext(src+'\n;({dishes,photos})');
await rm(path('dist/'),{recursive:true,force:true});await mkdir(path('dist/assets/images/'),{recursive:true});await cp(path('assets/'),path('dist/assets/'),{recursive:true});for(const f of ['index.html','menu.html','reservations.html','events.html','about.html','404.html','favicon.svg'])await cp(path(f),path('dist/'+f));
const urls=[...new Set([...data.dishes.map(x=>x.src),...Object.values(data.photos)])];const cache={};let cursor=0;const offline=process.argv.includes('--offline');
async function worker(){while(cursor<urls.length){let url=urls[cursor++];if(offline)continue;try{let response=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{Accept:'image/webp,image/jpeg,image/png','User-Agent':'Mozilla/5.0'}});if(!response.ok)throw Error('HTTP '+response.status);let type=response.headers.get('content-type')||'';let ext=type.includes('webp')?'webp':type.includes('jpeg')?'jpg':type.includes('png')?'png':null;if(!ext)throw Error('Not an image: '+type);let bytes=Buffer.from(await response.arrayBuffer());if(bytes.length<1000||bytes.length>15000000)throw Error('Unexpected image size');if((ext==='jpg'&&!(bytes[0]===255&&bytes[1]===216))||(ext==='png'&&bytes.subarray(1,4).toString()!=='PNG')||(ext==='webp'&&bytes.subarray(8,12).toString()!=='WEBP'))throw Error('Invalid image signature');let name=createHash('sha256').update(url).digest('hex').slice(0,18)+'.'+ext;let local='assets/images/'+name;await writeFile(path('dist/'+local),bytes);cache[url]=local;console.log('Cached',local)}catch(e){console.warn('Using remote fallback:',url,e.message)}}}
await Promise.all(Array.from({length:8},worker));await writeFile(path('dist/assets/js/data.js'),src+'\nconst photoCache='+JSON.stringify(cache)+';\nfor(const d of dishes)d.src=photoCache[d.src]||d.src;for(const k of Object.keys(photos))photos[k]=photoCache[photos[k]]||photos[k];\n');console.log(`Photo cache: ${Object.keys(cache).length}/${urls.length}. ${offline?'Offline test mode.':'Review failed downloads before public launch.'}`);

// Optional typography: localize Google Fonts at deployment, not at runtime.
// No font binary is bundled with this source archive. If the download is blocked, use the CSS fallback stack.
if(!offline){
 try{
  const fontRoot='dist/assets/fonts/';
  const endpoint='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,700;1,400&display=swap';
  const res=await fetch(endpoint,{signal:AbortSignal.timeout(10000),headers:{'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}});
  if(!res.ok)throw Error('Font CSS HTTP '+res.status);
  let fontCss=await res.text();const matches=[...new Set([...fontCss.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(x=>x[1]))];if(!matches.length||!fontCss.includes('@font-face'))throw Error('No font files returned');
  await mkdir(path(fontRoot),{recursive:true});
  await Promise.all(matches.map(async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('Font HTTP '+r.status);const bytes=Buffer.from(await r.arrayBuffer());if(bytes.subarray(0,4).toString()!=='wOF2')throw Error('Unexpected font format');const name=createHash('sha256').update(url).digest('hex').slice(0,16)+'.woff2';await writeFile(path(fontRoot+name),bytes);fontCss=fontCss.split(url).join(name)}));
  await writeFile(path(fontRoot+'fonts.css'),fontCss);
  for(const f of ['index.html','menu.html','reservations.html','events.html','about.html','404.html']){const html=await readFile(path('dist/'+f),'utf8');await writeFile(path('dist/'+f),html.replace('</head>','<link rel="stylesheet" href="assets/fonts/fonts.css"></head>'))}
  console.log(`Font cache: ${matches.length} local font files`);
 }catch(e){console.warn('Font caching unavailable; using system font fallbacks:',e.message)}
}
