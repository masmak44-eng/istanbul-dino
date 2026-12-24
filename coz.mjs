// node coz.mjs <kod> [hedef klasör] : kilitli kopyadan oyunu (web/) ve kaynak kodunu geri çıkarır
import fs from 'fs';import path from 'path';import crypto from 'crypto';import zlib from 'zlib';
const [code,O='cozulmus']=process.argv.slice(2);const D=path.dirname(new URL(import.meta.url).pathname)+'/';const raw=crypto.pbkdf2Sync(code.toUpperCase().replace(/[^A-Z0-9]/g,''),'istanbul-dino',200000,32,'sha256');
const dec=f=>{const b=fs.readFileSync(D+f);const c=crypto.createDecipheriv('aes-256-gcm',raw,b.subarray(0,12));c.setAuthTag(b.subarray(-16));const d=Buffer.concat([c.update(b.subarray(12,-16)),c.final()]);return d[0]?zlib.gunzipSync(d.subarray(1)):d.subarray(1)};
const ix=/IDX='([^']+)'/.exec(fs.readFileSync(D+'sw.js','utf8'))[1];const I=JSON.parse(dec('d/'+ix));for(const p in I){const f=path.join(O,'web',p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,dec('d/'+I[p][0]))}
for(const p of['f','i'])for(const f of fs.readdirSync(D+p)){fs.mkdirSync(path.join(O,'web',p),{recursive:true});fs.copyFileSync(D+p+'/'+f,path.join(O,'web',p,f))}
if(fs.existsSync(D+'kaynak.bin'))fs.writeFileSync(path.join(O,'kaynak.tgz'),dec('kaynak.bin'));console.log(Object.keys(I).length,'dosya',O);
