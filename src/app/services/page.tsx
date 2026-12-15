import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import ServicesUI from "./ui";
export default async function ServicesPage(){const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");return <ServicesUI/>}