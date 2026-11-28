import {Photo} from '../ui';
import {BookingForm} from './form';
export const metadata={title:'Запись',alternates:{canonical:'/booking/'}};
export default function Page(){return <section className="booking soft"><div className="wrap split"><Photo name="booking" alt="Художественный образ женщины с чашкой у окна"/><div><p className="eyebrow">Запись</p><h1>Первый шаг — разговор</h1><BookingForm/></div></div></section>}
