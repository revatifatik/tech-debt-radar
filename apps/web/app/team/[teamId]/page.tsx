import TeamPageClient from "./team-page-client";

export default async function TeamPage({ params }: { params: Promise<{ teamId: string }> }) {
  const resolvedParams = await params;
  return <TeamPageClient teamId={resolvedParams.teamId} />;
}