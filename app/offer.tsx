import Link from 'next/link';
import {notFound} from 'next/navigation';
import {catalog,groupNote,price,offerLink,Offer} from '../lib/catalog';
import {Photo} from './ui';

export function findOffer(slug:string, types:Offer[1][]) {
 const item=catalog.find(entry=>entry[0]===slug && types.includes(entry[1]));
 if(!item) notFound();
 return item;
}
export function offerMetadata(item:Offer) {return {title:item[2],description:item[5],alternates:{canonical:offerLink(item)}}}
export function OfferPage({item}:{item:Offer}){
 const [,type,title,,duration,description,photo]=item;
 const labels={service:'Консультации',program:'Программы',group:'Тематические группы',material:'Материалы',club:'Клуб'};
 const links={service:'/#consultations',program:'/#programs',group:'/groups/',material:'/materials/',club:'/club/'};
 return <section className="soft"><div className="wrap"><Link className="textlink back" href={links[type]}>{labels[type]}</Link><div className="split offer"><Photo name={'concept-'+photo}/><div className="splitcopy"><p className="eyebrow">{duration}</p><h1>{title}</h1><p>{description}</p>{type==='group'&&<><p>{groupNote}</p><p>Даты ближайшего набора будут опубликованы здесь.</p></>}{type==='material'&&<p>Доступ откроется после запуска магазина.</p>}<p className="price">{price(item)}</p><Link className="button" href={'/booking/?offer='+item[0]}>{type==='material'?'Узнать о запуске':type==='group'?'Выбрать группу':'Выбрать формат'}</Link></div></div></div></section>
}
