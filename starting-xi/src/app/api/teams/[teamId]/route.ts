import { getPublicTeamById } from '../../../../data/service';

export async function GET(_request: Request, { params }: { params: Promise<{ teamId: string }> }) {
  const { teamId } = await params;
  const team = getPublicTeamById(teamId);
  if (!team) return Response.json({ error: 'Team not found.' }, { status: 404 });
  return Response.json(team, { headers: { 'Cache-Control': 'no-store' } });
}
