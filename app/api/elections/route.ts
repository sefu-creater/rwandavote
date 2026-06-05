import { NextResponse } from "next/server";

type DemoElection = {
  id: string;
  name: string;
  voters: number;
  questions: number;
  closesAt: string;
  portal: string;
  receiptPrefix: string;
  createdAt: string;
};

const elections = new Map<string, DemoElection>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const voters = Math.max(1, Math.min(500000, Math.round(Number(body.voters) || 1)));
    const questions = Math.max(1, Math.min(20, Math.round(Number(body.questions) || 1)));
    const closeInDays = Math.max(1, Math.min(90, Math.round(Number(body.closeInDays) || 14)));

    if (name.length < 3) {
      return NextResponse.json(
        { error: "Name the demo election with at least three characters." },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
    const closesAt = new Date(Date.now() + closeInDays * 24 * 60 * 60 * 1000).toISOString();
    const election: DemoElection = {
      id,
      name,
      voters,
      questions,
      closesAt,
      portal: `https://${slug || "demo"}.vote.local`,
      receiptPrefix: id.slice(0, 8).toUpperCase(),
      createdAt: new Date().toISOString()
    };

    elections.set(id, election);

    return NextResponse.json({
      ok: true,
      election,
      checklist: [
        "Import voter list",
        "Review ballot rules",
        "Send voter credentials",
        "Publish certified results"
      ]
    });
  } catch {
    return NextResponse.json(
      { error: "The election could not be created." },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    count: elections.size,
    elections: Array.from(elections.values()).slice(-10)
  });
}
