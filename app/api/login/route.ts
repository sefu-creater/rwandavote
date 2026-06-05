import { NextResponse } from "next/server";
import { findAccountByVotingWebsite, sanitizeSubdomain } from "@/lib/account-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const votingWebsite = sanitizeSubdomain(String(body.votingWebsite || ""));

    if (!votingWebsite || votingWebsite.length < 3) {
      return NextResponse.json(
        { error: "Please enter your organization's voting website." },
        { status: 400 }
      );
    }

    const account = findAccountByVotingWebsite(votingWebsite);

    if (!account) {
      return NextResponse.json(
        {
          error: "This voting website does not exist.",
          redirect: "/login?invalidAccount=1"
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      accountId: account.id,
      organization: account.organization,
      votingWebsite: account.votingWebsite,
      workspace: `https://${account.votingWebsite}.rwandavote.com/manage`,
      message: "Election Manager found."
    });
  } catch {
    return NextResponse.json(
      { error: "The login request could not be read." },
      { status: 400 }
    );
  }
}
