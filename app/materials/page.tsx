import {Cards,Intro} from '../ui';
export const metadata={title:'Материалы',alternates:{canonical:'/materials/'}};
export default function Page(){return <><Intro label="Магазин" title="Материалы для самостоятельной работы" text="Дневник, аудио, мини-курсы и мастер-класс. Покупки откроются после запуска магазина."/><section><div className="wrap"><Cards types={['material']}/></div></section></>}
