import { Round } from "../model/GameState";
import { Membership } from "../model/Membership";
import { PID } from "../model/Player";

// In person, every player's idle screen should look like a Liberal's.
export function filterPrivateInfo(rounds: Round[], yourPID?: PID): Round[] {

  const currentRound = rounds[rounds.length - 1];
  const currentState = currentRound.states[currentRound.states.length - 1];
  if (currentState.currentEvent === 'end game') {
    return rounds;
  }

  return rounds.map(round => ({
    ...round,
    players: Object.fromEntries(Object.values(round.players).map(player => [
      player.PID, {
        ...player,
        membership: player.PID === yourPID ? Membership.Liberal : Membership.Unknown,
      },
    ])),
    states: round.states.map(state => state.you ? {
      ...state,
      you: { ...state.you, membership: Membership.Liberal },
    } : state),
  }));
};