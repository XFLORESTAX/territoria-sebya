import Link from 'next/link';
import {About,Cards,ClubPreview,Heading,Photo} from './ui';
import {faq,steps,topics} from '../lib/content';
import {groupNote} from '../lib/catalog';
import {BookingForm} from './booking/form';

export const metadata = {alternates:{canonical:'/'}};
export default function Home(){return <>
 <section className="hero"><div className="hero-copy"><p className="eyebrow">Психология · Отношения · Самопознание</p><h1>Позволь себе<br/><em>быть собой.</em></h1><p>Пространство, где начинается знакомство с настоящей собой, своими чувствами, желаниями и возможностями.</p><Link className="button gold" href="/booking/">Записаться на консультацию</Link><p className="hero-meta">Онлайн <b>·</b> Конфиденциально <b>·</b> Индивидуально</p></div><Photo className="hero-photo" name="hero" alt="Женщина на прогулке среди оливковых деревьев" priority/></section>
 <section id="consultations"><div className="wrap"><Heading label="Индивидуальные консультации" title="Твой путь начинается здесь" text="Выберите формат первой встречи или начните с нескольких разговоров."/><Cards types={['service']}/></div></section>
 <section className="topics soft"><div className="wrap"><Heading title="С какими запросами можно обратиться"/><ul>{topics.map(topic=><li key={topic}>{topic}</li>)}</ul></div></section>
 <About/>
 <section><div className="wrap"><Heading title="Как проходит работа"/><ol className="steps">{steps.map(([title,text])=><li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
 <section className="soft" id="programs"><div className="wrap"><Heading label="Долгосрочные программы" title="Искусство быть собой" text="Регулярные встречи и время для практики между ними."/><Cards types={['program']}/></div></section>
 <section><div className="wrap"><Heading label="Тематические группы" title="Группы: пространство перемен" text={groupNote}/><Cards types={['group']}/><Link className="button outline section-link" href="/groups/">Группы и расписание</Link></div></section>
 <ClubPreview/>
 <section><div className="wrap"><Heading label="Магазин" title="Материалы для самостоятельной работы"/><Cards types={['material']}/></div></section>
 <section className="soft"><div className="wrap faq"><Heading title="Частые вопросы"/><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
 <section className="booking"><div className="wrap split"><Photo name="booking" alt="Художественный образ женщины с чашкой у окна"/><div><Heading label="Запись" title="Первый шаг — разговор"/><BookingForm/></div></div></section>
 </>}
