'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
export default function Page(){
 const [delivered,setDelivered]=useState(false);
 useEffect(()=>{setDelivered(sessionStorage.getItem('territory-booking-delivered')==='1');sessionStorage.removeItem('territory-booking-delivered');},[]);
 return <section className="intro"><div className="wrap"><h1>{delivered?'Заявка доставлена':'Подтверждение заявки'}</h1><p>{delivered?'Мы свяжемся с вами по указанному контакту.':'Подтверждение появится после отправки заявки.'}</p><Link className="button" href={delivered?'/':'/booking/'}>{delivered?'На главную':'К записи'}</Link></div></section>;
}
