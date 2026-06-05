import { NextResponse } from "next/server";
import { calculateEstimate, type EstimateInput } from "@/lib/pricing";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EstimateInput>;
    const voters = Number(body.voters);

    if (!Number.isFinite(voters) || voters < 1) {
      return NextResponse.json(
        { error: "Enter at least one eligible voter." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      calculateEstimate({
        voters,
        managed: Boolean(body.managed),
        telephone: Boolean(body.telephone),
        paper: Boolean(body.paper),
        nominations: Boolean(body.nominations),
        annual: Boolean(body.annual)
      })
    );
  } catch {
    return NextResponse.json(
      { error: "The estimate request could not be read." },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    calculateEstimate({
      voters: 750,
      managed: false,
      telephone: false,
      paper: false,
      nominations: true,
      annual: false
    })
  );
}
