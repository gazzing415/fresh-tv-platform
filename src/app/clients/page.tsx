import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import ClientsUI from "./ui";
export default async function ClientsPage(){
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser(); if(!user)redirect("/login");
 const {data}=await supabase.from("clients").select("id,name,email,created_at").eq("reseller_id",user.id).order("created_at",{ascending:false});
 return <ClientsUI initial={data||[]}/>;
}