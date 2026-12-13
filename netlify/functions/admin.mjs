import {getStore} from '@netlify/blobs';
import {legacy} from '../lib/generated.mjs';
import {admin,json} from '../lib/core.mjs';
export default async req=>{try{return await admin(req,getStore({name:'graduation-guests',consistency:'strong'}),legacy,process.env.ADMIN_PASSWORD)}catch{return json({error:'Guest storage unavailable. Please retry.'},503)}};
