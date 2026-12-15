import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
export async function POST(req:Request){
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json(); const name=String(b.name||"").trim(); const email=String(b.email||"").trim();
 if(!name)return NextResponse.json({error:"Emri është i detyrueshëm."},{status:400});
 const {data,error}=await supabase.from("clients").insert({reseller_id:user.id,name,email:email||null}).select("id,name,email,created_at").single();
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({data});
}
export async function GET(){
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const {data,error}=await supabase.from("clients").select("id,name,email,created_at").eq("reseller_id",user.id).order("created_at",{ascending:false});
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({data:data||[]});
}