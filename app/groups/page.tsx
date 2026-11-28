import {Cards,Intro} from '../ui';
import {groupNote} from '../../lib/catalog';
export const metadata={title:'Тематические группы',alternates:{canonical:'/groups/'}};
export default function Page(){return <><Intro label="Тематические группы" title="Группы: пространство перемен" text={groupNote}/><section><div className="wrap"><p className="notice">Расписание появится после подтверждения дат ближайшего набора.</p><Cards types={['group']}/></div></section></>}
