import Link from 'next/link';
import Image from 'next/image';
import {Offer,catalog,price,offerLink,clubDescription} from '../lib/catalog';

const nav = [['/#consultations','Консультации'],['/#programs','Программы'],['/groups/','Группы'],['/club/','Клуб'],['/materials/','Материалы'],['/about/','Обо мне']];
function Brand(){return <Link className="brand" href="/"><span className="mark" aria-hidden="true">✳</span><span>ТЕРРИТОРИЯ СЕБЯ<small>ПРОСТРАНСТВО ПСИХОЛОГИИ</small></span></Link>}
export function Header(){return <header className="header"><div className="wrap head"><Brand/><nav aria-label="Основная навигация" className="desktop">{nav.map(([url,label])=><Link key={url} href={url}>{label}</Link>)}</nav><Link href="/booking/" className="button compact header-cta">Записаться</Link><details className="mobile"><summary>Меню</summary><nav aria-label="Мобильная навигация">{nav.map(([url,label])=><a key={url} href={url}>{label}</a>)}<a href="/booking/">Записаться</a></nav></details></div></header>}
export function Footer(){return <footer><div className="wrap foot"><Brand/><nav aria-label="Правовые документы"><Link href="/privacy/">Конфиденциальность</Link><Link href="/terms/">Условия</Link><Link href="/booking/">Запись</Link></nav><small>© ТЕРРИТОРИЯ СЕБЯ</small></div></footer>}
export function Photo({name,alt='',className='',priority=false}:{name:string,alt?:string,className?:string,priority?:boolean}){return <div className={'photo '+className}><Image src={'/images/'+name+'.webp'} alt={alt} fill priority={priority} sizes="(max-width: 680px) 100vw, (max-width: 990px) 50vw, 600px"/></div>}
export function Heading({label,title,text}:{label?:string,title:string,text?:string}){return <div className="heading">{label&&<p className="eyebrow">{label}</p>}<h2>{title}</h2>{text&&<p>{text}</p>}</div>}
export function Intro({label,title,text}:{label:string,title:string,text:string}){return <section className="intro"><div className="wrap"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{text}</p></div></section>}
export function Cards({types}:{types:Offer[1][]}){return <div className={'cards '+(types.includes('service')?'four':'')}>{catalog.filter(item=>types.includes(item[1])).map(item=><article className="card" key={item[0]}><Link href={offerLink(item)} tabIndex={-1} aria-hidden="true"><Photo name={'concept-'+item[6]}/></Link><div className="cardbody"><p className="meta">{item[4]}</p><h3>{item[2]}</h3><p>{item[5]}</p><div className="cardfoot"><strong>{price(item)}</strong><Link className="textlink" href={offerLink(item)} aria-label={'Подробнее о формате «'+item[2]+'»'}>Подробнее</Link></div></div></article>)}</div>}
export function About({full=false}:{full?:boolean}){
 return <section className="soft">
  <div className="wrap split">
   <Photo name="about" alt="Художественный портрет для проекта «ТЕРРИТОРИЯ СЕБЯ»"/>
   <div className="splitcopy">
    <p className="eyebrow">Обо мне</p>
    {full?<h1>Виктория Головкова</h1>:<h2>Виктория Головкова</h2>}
    <p className="serifline">Психологическое консультирование</p>
    <p>В работе я уделяю внимание чувствам, потребностям и личным границам. Мы вместе определяем, о чём важно поговорить, и выбираем темп, который вам подходит.</p>
    <p>Я прошла профессиональную переподготовку на факультете психологии МГУ имени М. В. Ломоносова.</p>
    <p className="meta">Иллюстрация проекта.</p>
    <Link className="button outline" href={full?'/booking/':'/about/'}>{full?'Выбрать формат консультации':'Подробнее обо мне'}</Link>
   </div>
  </div>
 </section>;
}
export function ClubPreview(){return <section className="forest"><div className="wrap split"><Photo name="concept-14" alt="Уютная гостиная с креслами для встреч"/><div className="splitcopy"><p className="eyebrow">Закрытое сообщество</p><h2>Навстречу к себе</h2><p className="serifline">Самая важная встреча в жизни — встреча с собой.</p><p>{clubDescription}</p><p className="price">От €39 / месяц</p><Link className="button gold" href="/club/">О сообществе</Link></div></div></section>}
