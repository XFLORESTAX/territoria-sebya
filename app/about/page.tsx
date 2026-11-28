import {About, Heading, Photo} from '../ui';

export const metadata = {
 title: 'Обо мне · Виктория Головкова',
 description: 'Виктория Головкова. Подход к психологическому консультированию и профессиональная переподготовка на факультете психологии МГУ.',
 alternates: {canonical: '/about/'},
};

export default function Page(){
 return <>
  <About full/>
  <figure className="wrap about-university">
   <div className="about-university-stage">
   <Photo name="msu-graduation" alt="Женщина в академической мантии с дипломом у таблички факультета психологии МГУ"/>
   </div>
   <figcaption>Художественная обработка фотографии</figcaption>
  </figure>
  <section>
   <div className="wrap legal">
    <Heading title="Образование"/>
    <h3>МГУ имени М. В. Ломоносова, факультет психологии</h3>
    <p>Программа профессиональной переподготовки «Практическая психология и современные методы психотерапии» — 600 часов. Обучение завершено в июне 2026 года.</p>
    <p>Диплом даёт право на ведение профессиональной деятельности в сфере психологического консультирования.</p>
    <p>Среди дисциплин программы — психологическое консультирование, психология личности, когнитивно-поведенческая психотерапия и терапия принятия и ответственности (ACT).</p>
    <p>Дополнительное обучение на факультете — 156 часов по сертификату к диплому. В него вошли вводные курсы по отдельным подходам и разбор случаев из психологической практики.</p>
    <p><a className="textlink" href="/documents/diploma-mgu.pdf">Диплом МГУ (PDF)</a></p>
    <p><a className="textlink" href="/documents/diploma-supplement-mgu.pdf">Приложение к диплому МГУ, 2 страницы (PDF)</a></p>
    <p><a className="textlink" href="/documents/certificate-mgu.pdf">Сертификат МГУ о дополнительном обучении (PDF)</a></p>
   </div>
  </section>
 </>;
}
