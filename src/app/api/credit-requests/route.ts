
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { data: requests, error } = await supabase
    .from("credit_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }

  return NextResponse.json({ requests });
}

export async function POST(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json(
      { error: "Profile not found" },
      { status: 403 }
    );
  }

  const body = await request.json();

  if (body.action === "create") {
    if (profile.role !== "reseller") {
      return NextResponse.json(
        { error: "Only resellers can request credits" },
        { status: 403 }
      );
    }

    const amount = Number(body.amount);
    const note = String(body.note || "").trim().slice(0, 300);

    if (
      !Number.isInteger(amount) ||
      amount < 1 ||
      amount > 100000
    ) {
      return NextResponse.json(
        { error: "Invalid credit amount" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("credit_requests")
      .insert({
        reseller_id: user.id,
        amount,
        note,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, request: data });
  }

  if (body.action === "review") {
    if (profile.role !== "admin") {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    const requestId = String(body.requestId || "");
    const decision = String(body.decision || "");

    if (
      !requestId ||
      !["approved", "rejected"].includes(decision)
    ) {
      return NextResponse.json(
        { error: "Invalid review details" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc(
      "admin_review_credit_request",
      {
        request_id: requestId,
        decision,
      }
    );

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data });
  }

  return NextResponse.json(
    { error: "Invalid action" },
    { status: 400 }
  );
}
