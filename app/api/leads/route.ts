import { NextResponse } from "next/server";
import { calculateEstimate } from "@/lib/pricing";

type LeadRecord = {
  id: string;
  name: string;
  email: string;
  organization: string;
  voters: number;
  need: string;
  message: string;
  createdAt: string;
};

const leads: LeadRecord[] = [];

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const organization = String(body.organization || "").trim();
    const need = String(body.need || "Online voting").trim();
    const message = String(body.message || "").trim();
    const voters = Math.max(1, Math.round(Number(body.voters) || 1));

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    if (!isEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    if (organization.length < 2) {
      return NextResponse.json(
        { error: "Please enter your organization." },
        { status: 400 }
      );
    }

    const id = `lead_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const record: LeadRecord = {
      id,
      name,
      email,
      organization,
      voters,
      need,
      message,
      createdAt: new Date().toISOString()
    };

    leads.unshift(record);

    const estimate = calculateEstimate({
      voters,
      managed: need.toLowerCase().includes("managed"),
      telephone: need.toLowerCase().includes("telephone"),
      paper: need.toLowerCase().includes("paper")
    });

    return NextResponse.json({
      ok: true,
      leadId: id,
      estimate,
      nextStep: "A solution specialist would normally follow up with a scoped quote."
    });
  } catch {
    return NextResponse.json(
      { error: "The request could not be submitted." },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    count: leads.length,
    recent: leads.slice(0, 5).map((lead) => ({
      id: lead.id,
      organization: lead.organization,
      voters: lead.voters,
      need: lead.need,
      createdAt: lead.createdAt
    }))
  });
}
