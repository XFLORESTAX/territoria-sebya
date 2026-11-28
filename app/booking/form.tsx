'use client';
import {useEffect,useState} from 'react';
import {catalog,price} from '../../lib/catalog';
import Link from 'next/link';

export function BookingForm(){
 const [offer,setOffer]=useState('');
 const [status,setStatus]=useState('');
 const [pending,setPending]=useState(false);
 const endpoint=process.env.NEXT_PUBLIC_BOOKING_ENDPOINT;
 useEffect(()=>{
  const id=new URLSearchParams(window.location.search).get('offer');
  if(catalog.some(item=>item[0]===id) && id) setOffer(id);
 },[]);
 return <form onSubmit={async event=>{
  event.preventDefault();
  if(!endpoint || pending) return;
  const values=Object.fromEntries(new FormData(event.currentTarget));
  setPending(true);setStatus('');
  try {
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
   if(response.ok && (await response.json()).delivered===true){
    sessionStorage.setItem('territory-booking-delivered','1');
    window.location.assign('/success/');
    return;
   }
   setStatus(response.status===429?'Слишком много попыток. Попробуйте позже.':'Заявка не доставлена. Проверьте поля и попробуйте снова.');
  } catch {setStatus('Не удалось связаться с сервером. Попробуйте позже.');}
  finally {setPending(false);}
 }}>
 {!endpoint&&<p className="notice">Запись пока закрыта. Здесь можно посмотреть, какие данные понадобятся после запуска.</p>}
 <label>Выбранный формат<select name="offer" required value={offer} onChange={event=>setOffer(event.target.value)}><option value="">Выберите формат</option>{catalog.map(item=><option key={item[0]} value={item[0]}>{item[1]==='club'?'Клуб · ':''}{item[2]} · {price(item)}</option>)}</select></label>
 <div className="fields"><label>Имя<input name="name" required maxLength={80} autoComplete="given-name" disabled={!endpoint}/></label><label>Email или Telegram<input name="contact" required maxLength={140} disabled={!endpoint}/></label></div>
 <div className="fields"><label>Предпочтительное время<input name="time" type="datetime-local" required disabled={!endpoint}/></label><label>Часовой пояс<input name="timezone" placeholder="Например, Europe/Moscow" maxLength={80} required disabled={!endpoint}/></label></div>
 <label className="trap" aria-hidden="true">Сайт<input name="website" tabIndex={-1} autoComplete="off"/></label>
 <label className="consent"><input type="checkbox" name="consent" required disabled={!endpoint}/><span>Согласна или согласен с <Link href="/privacy/">политикой обработки персональных данных</Link>.</span></label>
 <button className="button" disabled={!endpoint||pending}>{pending?'Отправляем…':'Отправить заявку'}</button>
 <p role="status">{status}</p>
 </form>;
}
