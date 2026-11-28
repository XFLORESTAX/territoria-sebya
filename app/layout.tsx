import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './style.css';
import {Header, Footer} from './ui';

export const metadata: Metadata = {
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://territoria-sebya.limitlessdisc1.chatgpt.site'),
 title: {default:'ТЕРРИТОРИЯ СЕБЯ — пространство психологии',template:'%s · ТЕРРИТОРИЯ СЕБЯ'},
 description:'Индивидуальные консультации, программы, тематические группы, клуб «Навстречу к себе» и материалы для самостоятельной работы.',
 robots:{index:false,follow:false},
 openGraph:{locale:'ru_RU',type:'website',siteName:'ТЕРРИТОРИЯ СЕБЯ',images:['/images/hero.webp']},
};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="ru"><body><a className="skip" href="#main">К содержанию</a><Header/><main id="main">{children}</main><Footer/></body></html>;
}
