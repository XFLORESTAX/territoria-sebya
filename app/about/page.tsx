import Image from 'next/image';
import {About, Heading, Photo} from '../ui';

export const metadata = {
 title: 'Обо мне · Виктория Головкова',
 description: 'Виктория Головкова. Подход к психологическому консультированию и профессиональная переподготовка на факультете психологии МГУ.',
 alternates: {canonical: '/about/'},
};

const documents = [
 {id:'diploma-supplement-mgu',page:1,title:'Приложение к диплому'},
 {id:'diploma-supplement-mgu',page:2,title:'Дисциплины и часы обучения'},
 {id:'certificate-mgu',page:1,title:'Сертификат о дополнительном обучении'},
];

export default function Page(){
 return <>
  <About full/>
  <section>
   <div className="wrap legal">
    <Heading title="Образование"/>
    <h3>МГУ имени М. В. Ломоносова, факультет психологии</h3>
    <p>Программа профессиональной переподготовки «Практическая психология и современные методы психотерапии» — 600 часов. Обучение завершено в июне 2026 года.</p>
    <p>Диплом даёт право на ведение профессиональной деятельности в сфере психологического консультирования.</p>
    <p>Среди дисциплин программы — психологическое консультирование, психология личности, когнитивно-поведенческая психотерапия и терапия принятия и ответственности (ACT).</p>
    <p>Дополнительное обучение на факультете — 156 часов по сертификату к диплому. В него вошли вводные курсы по отдельным подходам и разбор случаев из психологической практики.</p>
    <a className="about-diploma" href="/documents/diploma-mgu.pdf">
     <Image src="/documents/diploma-mgu-1.webp" alt="Копия диплома МГУ о профессиональной переподготовке" width={1050} height={788}/>
     <span className="textlink">Открыть диплом МГУ (PDF)</span>
    </a>
   </div>
  </section>
  <figure className="wrap about-university">
   <div className="about-university-stage">
    <Image className="about-mgu-mark" src="/images/about-mgu-mark.png" alt="Эмблема МГУ" width={146} height={219}/>
    <Photo name="msu-graduation" alt="Женщина в академической мантии с дипломом у таблички факультета психологии МГУ"/>
   </div>
   <figcaption>Художественная обработка фотографии</figcaption>
  </figure>
  <section className="soft">
   <div className="wrap">
    <Heading title="Документы к диплому"/>
    <div className="about-documents">{documents.map(({id,page,title})=><figure key={id+page}>
     <a href={'/documents/'+id+'.pdf'+(page>1?'#page='+page:'')} aria-label={title+' (PDF)'}>
      <Image src={'/documents/'+id+'-'+page+'.webp'} alt={title} width={725} height={1050}/>
     </a>
     <figcaption>{title}</figcaption>
    </figure>)}</div>
   </div>
  </section>
  <section>
   <div className="wrap">
    <Heading title="Фотографии"/>
    <div className="about-gallery">
     <Photo name="about-standing" alt="Художественный портрет в светлом костюме у окна"/>
     <Photo name="about-study" alt="Художественный портрет в оливковом жакете у книжного шкафа"/>
    </div>
   </div>
  </section>
 </>;
}
