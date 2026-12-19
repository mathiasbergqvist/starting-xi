import { checkGuess } from '../../../../../data/service';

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
    !('targetId' in body) ||
    !('guess' in body) ||
    typeof body.targetId !== 'string' ||
    typeof body.guess !== 'string' ||
    body.targetId.length > 40 ||
    body.guess.length > 80
  ) {
    return Response.json({ error: 'A target and guess are required.' }, { status: 400 });
  }

  const result = checkGuess(teamId, body.targetId, body.guess);
  if (!result) return Response.json({ error: 'Quiz target not found.' }, { status: 404 });

  return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });
}
