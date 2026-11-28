import type {MetadataRoute} from 'next';
import {catalog,offerLink} from '../lib/catalog';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap {
 const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://territoria-sebya.limitlessdisc1.chatgpt.site';
 return ['/', '/groups/', '/club/', '/materials/', '/about/', '/booking/', '/privacy/', '/terms/', ...catalog.filter(item=>item[1]!=='club').map(offerLink)].map(path=>({url:new URL(path,base).href}));
}
