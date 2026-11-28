import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {validate,createBookingServer} from '../server/booking.mjs';

const origin='https://territory.example';
const input={name:'Анна',contact:'@username',offer:'club-3',time:'2027-01-01T15:00',timezone:'Europe/Moscow',consent:'on'};
test('validates consent, format, contact and calendar date',()=>{
 assert.equal(validate(input).offer,'club-3');
 for(const patch of [{website:'bot'},{consent:''},{contact:'text'},{time:'2027-02-30T15:00'},{timezone:'wrong'},{offer:'unknown'}]){
  assert.equal(validate({...input,...patch}),null);
 }
});
test('confirms delivery only after downstream acknowledgement and limits attempts',async t=>{
 const server=createBookingServer({origin,webhook:'https://example.test',secret:'test', deliver:async(_url,request)=>{
  assert.equal(request.headers.Authorization,'Bearer test');
  const data=JSON.parse(request.body);
  return Response.json({delivered:data.name==='Анна'});
 }});
 server.listen(0,'127.0.0.1');await once(server,'listening');
 t.after(()=>server.close());
 const url='http://127.0.0.1:'+server.address().port+'/booking';
 const send=(body,requestOrigin=origin)=>fetch(url,{method:'POST',headers:{Origin:requestOrigin,'Content-Type':'application/json'},body:JSON.stringify(body)});
 assert.equal((await send(input,'https://wrong.example')).status,403);
 assert.equal((await send({...input,website:'spam'})).status,422);
 assert.equal((await send({...input,name:'Другой'})).status,502);
 assert.deepEqual(await (await send(input)).json(),{delivered:true});
 assert.equal((await send(input)).status,200);
 assert.equal((await send(input)).status,200);
 assert.equal((await send(input)).status,429);
});
