import {describe,it,expect} from "vitest";
import {validateQuote} from "./quote";
describe("quote validation",()=>{
 const valid={email:"test@example.com",message:"Synthetic test message",consent:true};
 it("accepts valid input",()=>expect(validateQuote(valid)).toEqual({email:valid.email,message:valid.message}));
 it("rejects absent consent",()=>expect(validateQuote({...valid,consent:false})).toBeNull());
 it("rejects malformed email",()=>expect(validateQuote({...valid,email:"bad"})).toBeNull());
 it("rejects oversized messages",()=>expect(validateQuote({...valid,message:"x".repeat(2001)})).toBeNull());
 it("rejects null",()=>expect(validateQuote(null)).toBeNull());
});
