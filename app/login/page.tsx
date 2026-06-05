import { LoginForm } from "@/components/LoginForm";

export const metadata = {
  title: "Simply Voting :: Election Manager",
  description: "Log in to the Election Manager with your voting website."
};

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ invalidAccount?: string }>;
}) {
  const params = await searchParams;
  const showInvalidAccount = params?.invalidAccount === "1";

  return (
    <main className="login-page">
      <div className="login-shell">
        <LoginForm showInvalidAccount={showInvalidAccount} />
      </div>
    </main>
  );
}
