import {getStore} from '@netlify/blobs';
import {legacy,template} from '../lib/generated.mjs';
import {invitation,headers} from '../lib/core.mjs';
// Route directly to the function; do not depend on rewrite query-string injection.
export const config = {path: ['/invite/:code', '/invite/:code/']};
export default async (req,context)=>{try{return await invitation(req,getStore({name:'graduation-guests',consistency:'strong'}),legacy,template,context?.params?.code)}catch{return new Response('Invitation temporarily unavailable. Please refresh.',{status:503,headers})}};
