import {getStore} from '@netlify/blobs';
import {legacy,template} from '../lib/generated.mjs';
import {invitation,headers} from '../lib/core.mjs';
export default async req=>{try{return await invitation(req,getStore({name:'graduation-guests',consistency:'strong'}),legacy,template)}catch{return new Response('Invitation temporarily unavailable. Please refresh.',{status:503,headers})}};
