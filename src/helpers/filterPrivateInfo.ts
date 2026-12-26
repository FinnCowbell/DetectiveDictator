import { Round } from "../model/GameState";
import { Membership } from "../model/Membership";

// From all nested player objects (you, players, etc.), remove the membership field
export function filterPrivateInfo(rounds: Round[]): Round[] {

  const currentRound = rounds[rounds.length - 1];
  const currentState = currentRound.states[currentRound.states.length - 1];
  if (currentState.currentEvent === 'end game') {
    return rounds;
  }

  return rounds.map(round => ({
    ...round,
    players: Object.fromEntries(Object.values(round.players).map(player => [
      player.PID, { ...player, membership: Membership.Unknown },
    ])),
    states: round.states.map(state => state.you ? {
      ...state,
      you: { ...state.you, membership: Membership.Unknown },
    } : state),
  }));
};