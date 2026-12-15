import {describe,it,expect,vi,afterEach} from "vitest";import {onRequestPost} from "./contact";
const env={CONTACT_ENABLED:"true",TURNSTILE_SECRET:"test",CONTACT_HOST:"example.com",RESEND_API_KEY:"test",CONTACT_FROM:"a@example.com",CONTACT_TO:"b@example.com"};
const req=(data:unknown,origin="https://example.com")=>new Request("https://example.com/api/contact",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:JSON.stringify(data)});
const data={email:"test@example.com",message:"Synthetic message",consent:true,token:"test"};
afterEach(()=>vi.unstubAllGlobals());
describe("contact endpoint",()=>{
it("fails closed without configuration",async()=>expect((await onRequestPost({request:req(data),env:{}})).status).toBe(503));
it("rejects foreign origin",async()=>expect((await onRequestPost({request:req(data,"https://other.example"),env})).status).toBe(403));
it("rejects invalid input",async()=>expect((await onRequestPost({request:req({}),env})).status).toBe(400));
it("rejects failed challenge without sending email",async()=>{const mock=vi.fn().mockResolvedValue(new Response(JSON.stringify({success:false})));vi.stubGlobal("fetch",mock);expect((await onRequestPost({request:req(data),env})).status).toBe(403);expect(mock).toHaveBeenCalledTimes(1);});
it("sends only after valid challenge",async()=>{const mock=vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({success:true,hostname:"example.com",action:"contact"}))).mockResolvedValueOnce(new Response("{}"));vi.stubGlobal("fetch",mock);expect((await onRequestPost({request:req(data),env})).status).toBe(200);expect(mock).toHaveBeenCalledTimes(2);});
});