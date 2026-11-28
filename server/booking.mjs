import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import {catalog} from '../lib/catalog.ts';

const offerIds = new Set(catalog.map(([id]) => id));
const limit = 4096;

export function validate(input) {
 if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
 const {name, contact, offer, time, timezone, consent, website} = input;
 if (website || consent !== 'on' || !offerIds.has(offer)) return null;
 if (typeof name !== 'string' || !name.trim() || name.length > 80 || /[\r\n]/.test(name)) return null;
 if (typeof contact !== 'string' || contact.length > 140 || !/^(?:@[a-zA-Z0-9_]{5,32}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(contact.trim())) return null;
 if (typeof time !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(time)) return null;
 const parsed = new Date(time + 'Z');
 if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,16) !== time) return null;
 if (typeof timezone !== 'string' || timezone.length > 80) return null;
 try { new Intl.DateTimeFormat('ru', {timeZone:timezone}); } catch { return null; }
 return {name:name.trim(),contact:contact.trim(),offer,time,timezone,consent:true};
}

export function createBookingServer({origin, webhook, secret, deliver=fetch}={}) {
 const attempts = new Map();
 const windowMs = 60_000;
 return createServer(async (req,res)=>{
  const send = (code,data={}) => {
   res.writeHead(code, {'Content-Type':'application/json','Cache-Control':'no-store'});
   res.end(JSON.stringify(data));
  };
  if (req.url !== '/booking') return send(404);
  if (!origin || req.headers.origin !== origin) return send(403);
  res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Vary','Origin');
  if (req.method === 'OPTIONS') {
   res.setHeader('Access-Control-Allow-Methods','POST');
   res.setHeader('Access-Control-Allow-Headers','Content-Type');
   res.writeHead(204).end();
   return;
  }
  if (req.method !== 'POST') return send(405);
  if (!webhook || !secret) return send(503);
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(415);
  const now=Date.now();
  for (const [key,value] of attempts) if (value.expires <= now) attempts.delete(key);
  const ip=req.socket.remoteAddress;
  const bucket=attempts.get(ip) ?? {count:0,expires:now+windowMs};
  if (bucket.count>=5 || (!attempts.has(ip) && attempts.size>=5000)) return send(429);
  bucket.count+=1;
  attempts.set(ip,bucket);
  if (Number(req.headers['content-length'])>limit) return send(413);
  try {
   let length=0;
   const chunks=[];
   for await (const chunk of req.iterator({destroyOnReturn:false})) {
    length+=chunk.length;
    if (length>limit) {res.setHeader('Connection','close'); return send(413);}
    chunks.push(chunk);
   }
   let input;
   try {input=JSON.parse(Buffer.concat(chunks).toString('utf8'));} catch {return send(400);}
   const data=validate(input);
   if (!data) return send(422);
   const result=await deliver(webhook,{
    method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+secret},
    body:JSON.stringify(data),redirect:'error',signal:AbortSignal.timeout(8000)
   });
   if (!result.ok || (await result.json()).delivered!==true) return send(502);
   return send(200,{delivered:true});
  } catch {return send(502);}
 });
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
 const {BOOKING_ALLOWED_ORIGIN,BOOKING_WEBHOOK_URL,BOOKING_WEBHOOK_TOKEN,PORT}=process.env;
 const server=createBookingServer({origin:BOOKING_ALLOWED_ORIGIN,webhook:BOOKING_WEBHOOK_URL,secret:BOOKING_WEBHOOK_TOKEN});
 server.listen(Number(PORT || 3001));
}
