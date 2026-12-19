import { notFound } from 'next/navigation';
import App from '../components/app';
import { getPublicTeamById } from '../data/service';

export default function HomePage() {
  const team = getPublicTeamById('manchester-united');
  if (!team) notFound();
  return <App team={team} />;
}
