import { getPlayer, manchesterUnited as team } from '../../data/teams';
import type { LineupSlot } from '../../data/teams';
import type { Round } from '../../game/quiz';
import { Flag, Icon, Shirt } from '../visuals';

import componentStyles from './PlayerMarker.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type PlayerMarkerProps = {
  slot: LineupSlot;
  round: Round;
  onSelect: (id: string) => void;
};

export function PlayerMarker({ slot, round, onSelect }: PlayerMarkerProps) {
  const player = getPlayer(team, slot);
  const status = round.answers[slot.id];
  const revealed = Boolean(status) || round.ended;
  const selected = round.selectedId === slot.id;
  const finalStatus = status || (round.ended ? 'unattempted' : 'hidden');

  return (
    <button
      className={localClass(styles, `player-marker ${selected ? 'selected' : ''} ${finalStatus}`)}
      style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
      onClick={() => onSelect(slot.id)}
      aria-pressed={selected}
      aria-label={`${slot.roleName}, number ${slot.number}, ${player.nationality}${revealed ? `, ${player.name}, ${finalStatus}` : ', not guessed'}`}
    >
      <span className={localClass(styles, 'shirt-wrap')}>
        <Shirt number={slot.number} goalkeeper={slot.role === 'GK'} />
        {status && (
          <span className={localClass(styles, `marker-state ${status}`)}>
            <Icon name={status === 'correct' ? 'check' : 'close'} size={12} />
          </span>
        )}
      </span>
      <span className={localClass(styles, 'marker-name')}>
        {revealed ? (
          player.shortName
        ) : (
          <span className={localClass(styles, 'hidden-name')} aria-hidden="true">
            ? ? ?
          </span>
        )}
      </span>
      <span className={localClass(styles, 'marker-clues')}>
        <strong>{slot.role}</strong>
        <Flag country={player.country} label={player.nationality} />
      </span>
    </button>
  );
}
