import { NextResponse } from "next/server";
import {
  addAccount,
  recentAccounts,
  sanitizeSubdomain,
  slugify,
  type AccountRecord
} from "@/lib/account-store";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const organization = String(body.organization || "").trim();
    const votingWebsite = sanitizeSubdomain(String(body.votingWebsite || ""));
    const country = String(body.country || "").trim();
    const address1 = String(body.address1 || "").trim();
    const address2 = String(body.address2 || "").trim();
    const city = String(body.city || "").trim();
    const stateProvince = String(body.stateProvince || "").trim();
    const postalCode = String(body.postalCode || "").trim();
    const timeZone = String(body.timeZone || "").trim();
    const phone = String(body.phone || "").trim();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const confirmPassword = String(body.confirmPassword || "");
    const captchaAnswer = String(body.captchaAnswer || "").trim();
    const termsAccepted = body.termsAccepted === "yes" || body.termsAccepted === true;

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }

    if (!isEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (organization.length < 2) {
      return NextResponse.json(
        { error: "Please enter your organization name." },
        { status: 400 }
      );
    }

    if (!votingWebsite || votingWebsite.length < 3) {
      return NextResponse.json(
        { error: "Please enter a voting website name with at least three characters." },
        { status: 400 }
      );
    }

    if (!country || !address1 || !city || !stateProvince || !postalCode || !timeZone) {
      return NextResponse.json(
        { error: "Please complete all required organization address fields." },
        { status: 400 }
      );
    }

    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
      return NextResponse.json(
        { error: "Username must be 3-32 characters and use letters, numbers, dots, underscores, or dashes." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Password and confirm password must match." },
        { status: 400 }
      );
    }

    if (captchaAnswer !== "7") {
      return NextResponse.json(
        { error: "Please answer the reCAPTCHA challenge correctly." },
        { status: 400 }
      );
    }

    if (!termsAccepted) {
      return NextResponse.json(
        { error: "Please accept the Terms of Service and Privacy Policy." },
        { status: 400 }
      );
    }

    const id = `acct_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const record: AccountRecord = {
      id,
      name,
      email,
      organization,
      votingWebsite,
      country,
      address1,
      address2,
      city,
      stateProvince,
      postalCode,
      timeZone,
      phone,
      username,
      createdAt: new Date().toISOString()
    };

    addAccount(record);

    return NextResponse.json({
      ok: true,
      accountId: id,
      workspace: `https://${votingWebsite || slugify(organization) || "workspace"}.rwandavote.com`,
      username,
      nextStep: "Your RwandaVote workspace is ready for election setup.",
      onboarding: [
        "Confirm organization profile",
        "Create your first election",
        "Import eligible voters",
        "Send secure voting invitations"
      ]
    });
  } catch {
    return NextResponse.json(
      { error: "The signup request could not be submitted." },
      { status: 400 }
    );
  }
}

export async function GET() {
  const recent = recentAccounts(5);

  return NextResponse.json({
    count: recent.length,
    recent: recent.map((signup) => ({
      id: signup.id,
      organization: signup.organization,
      votingWebsite: signup.votingWebsite,
      username: signup.username,
      createdAt: signup.createdAt
    }))
  });
}
