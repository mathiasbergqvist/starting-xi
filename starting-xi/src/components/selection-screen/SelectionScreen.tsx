import { ClubBadge, Flag, Icon, PitchLines, Shirt } from '../visuals';
import { manchesterUnited as team } from '../../data/teams';

import componentStyles from './SelectionScreen.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type SelectionScreenProps = {
  onPlay: () => void;
  inProgress: boolean;
};

function MiniPitch() {
  const markers = [
    [50, 15],
    [22, 36],
    [50, 36],
    [78, 36],
    [37, 56],
    [63, 56],
    [17, 76],
    [39, 76],
    [61, 76],
    [83, 76],
    [50, 93],
  ];

  return (
    <div className={localClass(styles, 'hero-art')} aria-hidden="true">
      <div className={localClass(styles, 'mini-pitch')}>
        <PitchLines />
        {markers.map(([x, y], index) => (
          <div
            className={localClass(styles, 'mini-player')}
            key={index}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <Shirt ghost={index !== 2 && index !== 5} number={index === 2 ? 11 : undefined} />
          </div>
        ))}
      </div>
      <div className={localClass(styles, 'floating-tag')}>
        <span className={localClass(styles, 'tag-check')}>
          <Icon name="check" size={15} />
        </span>{' '}
        Football knowledge. Put to the test.
      </div>
    </div>
  );
}

export function SelectionScreen({ onPlay, inProgress }: SelectionScreenProps) {
  return (
    <main className={localClass(styles, 'selection page-width')}>
      <section className={localClass(styles, 'hero')}>
        <div className={localClass(styles, 'hero-copy')}>
          <div className={localClass(styles, 'eyebrow hero-eyebrow')}>
            <span className={localClass(styles, 'tiny-pitch')} /> THE STARTING ELEVEN QUIZ
          </div>
          <h1>
            Know the club.
            <br />
            Name the <span>eleven.</span>
          </h1>
          <p>
            A shirt number. A nationality. A spot on the pitch.
            <br className={localClass(styles, 'desktop-break')} /> Can you put a name to every
            player?
          </p>
          <div className={localClass(styles, 'hero-meta')}>
            <span>
              <Icon name="target" size={17} /> 11 players to name
            </span>
            <span>
              <Icon name="shield" size={17} /> 3 mistakes to spare
            </span>
          </div>
        </div>
        <MiniPitch />
      </section>
      <section className={localClass(styles, 'clubs-section')} aria-labelledby="clubs-heading">
        <div className={localClass(styles, 'section-title')}>
          <div>
            <span className={localClass(styles, 'eyebrow muted')}>THE TEAMS</span>
            <h2 id="clubs-heading">Pick your club.</h2>
          </div>
          <span className={localClass(styles, 'collection-label')}>The collection starts here</span>
        </div>
        <button className={localClass(styles, 'team-card')} onClick={onPlay}>
          <div className={localClass(styles, 'team-art')}>
            <div className={localClass(styles, 'art-ring one')} />
            <div className={localClass(styles, 'art-ring two')} />
            <ClubBadge />
            <span className={localClass(styles, 'team-art-label')}>MANCHESTER • EST. 1878</span>
          </div>
          <div className={localClass(styles, 'team-card-content')}>
            <div className={localClass(styles, 'team-card-top')}>
              <span className={localClass(styles, 'league-pill')}>PREMIER LEAGUE</span>
              <span className={localClass(styles, 'card-country')}>
                <Flag country="GB-ENG" label="England" /> England
              </span>
            </div>
            <h3>Manchester United</h3>
            <p>
              The strongest XI. Everyone fit.
              <br />
              Eleven names between you and a perfect round.
            </p>
            <div className={localClass(styles, 'team-card-bottom')}>
              <span className={localClass(styles, 'team-details')}>
                {team.formation}
                <span>·</span>11 players
              </span>
              <span className={localClass(styles, 'button primary team-card-action')}>
                {inProgress ? 'Continue round' : 'Play this team'}
                <span className={localClass(styles, 'play-triangle')} />
              </span>
            </div>
          </div>
        </button>
      </section>
      <section className={localClass(styles, 'how-strip')} aria-label="How the quiz works">
        <div className={localClass(styles, 'how-title')}>
          <Icon name="help" size={22} />
          <strong>A little match prep</strong>
        </div>
        <p>
          Click a shirt. Guess the player. <strong>Three wrong answers and it’s full time.</strong>
        </p>
        <span className={localClass(styles, 'no-timer')}>No timer. Trust your football brain.</span>
      </section>
    </main>
  );
}
