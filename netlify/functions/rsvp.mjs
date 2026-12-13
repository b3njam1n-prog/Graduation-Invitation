import {getStore} from '@netlify/blobs';
import {legacy} from '../lib/generated.mjs';
import {rsvp,json} from '../lib/core.mjs';
export default async req=>{try{return await rsvp(req,getStore({name:'graduation-guests',consistency:'strong'}),legacy)}catch{return json({error:'Guest storage unavailable. Please retry.'},503)}};
