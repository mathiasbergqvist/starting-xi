import { revealAnswers } from '../../../../../data/service';

export async function POST(request: Request, { params }: { params: Promise<{ teamId: string }> }) {
  const { teamId } = await params;
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('targetIds' in body) ||
    !Array.isArray(body.targetIds) ||
    body.targetIds.length > 13 ||
    body.targetIds.some((targetId) => typeof targetId !== 'string' || targetId.length > 40)
  ) {
    return Response.json({ error: 'A list of target IDs is required.' }, { status: 400 });
  }

  return Response.json(
    { answers: revealAnswers(teamId, body.targetIds) },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
