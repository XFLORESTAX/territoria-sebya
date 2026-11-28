import {catalog,Offer} from '../../../lib/catalog';
import {findOffer,offerMetadata,OfferPage} from '../../offer';
const types:Offer[1][] = ['service','program'];
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return catalog.filter(item=>types.includes(item[1])).map(item=>({slug:item[0]}))}
export async function generateMetadata({params}:Props){return offerMetadata(findOffer((await params).slug,types))}
export default async function Page({params}:Props){return <OfferPage item={findOffer((await params).slug,types)}/>}
