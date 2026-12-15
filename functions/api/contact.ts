import {validateQuote} from "../../src/lib/quote";
type Env={CONTACT_ENABLED?:string;TURNSTILE_SECRET?:string;CONTACT_HOST?:string;RESEND_API_KEY?:string;CONTACT_FROM?:string;CONTACT_TO?:string};
export async function onRequestPost({request,env}:{request:Request;env:Env}):Promise<Response>{
 const reply=(status:number)=>new Response(JSON.stringify({ok:status===200}),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
 if(env.CONTACT_ENABLED!=="true"||!env.TURNSTILE_SECRET||!env.CONTACT_HOST||!env.RESEND_API_KEY||!env.CONTACT_FROM||!env.CONTACT_TO)return reply(503);
 if(request.headers.get("Origin")!==new URL(request.url).origin)return reply(403);
 if(!request.headers.get("Content-Type")?.startsWith("application/json"))return reply(415);
 try{
 const reader=request.body?.getReader();if(!reader)return reply(400);
 let size=0;const decoder=new TextDecoder();let raw="";
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();return reply(413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 let data;try{data=JSON.parse(raw)}catch{return reply(400)}
 const quote=validateQuote(data);if(!quote||typeof data.token!=="string"||data.token.length>2048||!data.token)return reply(400);
 const verify=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:data.token}),signal:AbortSignal.timeout(10000)});
 if(!verify.ok)return reply(502);
 const result=await verify.json() as {success?:boolean;hostname?:string;action?:string};
 if(!result.success||result.hostname!==env.CONTACT_HOST||result.action!=="contact")return reply(403);
 const mail=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],subject:"Mazufa contact request",reply_to:quote.email,text:quote.message}),signal:AbortSignal.timeout(10000)});
 return reply(mail.ok?200:502);
 }catch{return reply(502)}
}
