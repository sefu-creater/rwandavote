export type AccountRecord = {
  id: string;
  name: string;
  email: string;
  organization: string;
  votingWebsite: string;
  country: string;
  address1: string;
  address2: string;
  city: string;
  stateProvince: string;
  postalCode: string;
  timeZone: string;
  phone: string;
  username: string;
  createdAt: string;
};

const accounts: AccountRecord[] = [
  {
    id: "acct_demo",
    name: "Demo Administrator",
    email: "demo@rwandavote.com",
    organization: "Demo Union",
    votingWebsite: "demo-union",
    country: "Rwanda",
    address1: "KN 1 Avenue",
    address2: "",
    city: "Kigali",
    stateProvince: "Kigali City",
    postalCode: "00000",
    timeZone: "(UTC+02:00) Africa/Johannesburg",
    phone: "+250 789 743 080",
    username: "demo_admin",
    createdAt: new Date().toISOString()
  }
];

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 42);
}

export function sanitizeSubdomain(value: string) {
  return slugify(value).replace(/^-|-$/g, "");
}

export function addAccount(record: AccountRecord) {
  const existingIndex = accounts.findIndex(
    (account) => account.votingWebsite === record.votingWebsite
  );

  if (existingIndex >= 0) {
    accounts.splice(existingIndex, 1);
  }

  accounts.unshift(record);
}

export function findAccountByVotingWebsite(votingWebsite: string) {
  const sanitized = sanitizeSubdomain(votingWebsite);
  return accounts.find((account) => account.votingWebsite === sanitized) || null;
}

export function recentAccounts(limit = 5) {
  return accounts.slice(0, limit);
}
