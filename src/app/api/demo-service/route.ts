import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
export async function POST(req:Request){
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json(); const kind=b.kind==="iptv"?"iptv":"app";
 const identifier=String(b.identifier||"").trim(); const plan=String(b.plan||"").trim();
 if(!identifier||!plan)return NextResponse.json({error:"Plotëso të dhënat e kërkuara."},{status:400});
 // Demo only: no provider API is called and no real license/subscription is issued.
 const {data,error}=await supabase.from("activations").insert({
   reseller_id:user.id,service_type:kind,device_identifier:identifier,
   status:"demo",provider_reference:"DEMO-NOT-A-REAL-ACTIVATION"
 }).select("id,status,created_at").single();
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({data,message:"U regjistrua si provë. Nuk është aktivizim real."});
}