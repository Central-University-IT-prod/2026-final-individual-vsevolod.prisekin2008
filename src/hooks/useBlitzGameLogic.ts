import type { Question } from '../types/game';
import { useBlitzState } from './blitz/useBlitzState';
import { useBlitzFlow } from './blitz/useBlitzFlow';
import { useBlitzInteraction } from './blitz/useBlitzInteraction';

export const useBlitzGameLogic = (question: Question) => {
  const state = useBlitzState(question);
  const flow = useBlitzFlow(state, question);
  const interaction = useBlitzInteraction(state, flow, question);

  return {
    theme: state.theme,
    t: state.t,
    blitzPhase: state.blitzPhase,
    blitzIndex: state.blitzIndex,
    blitzCorrect: state.blitzCorrect,
    blitzTime: state.blitzTime,
    playerInput: state.playerInput,
    setPlayerInput: state.setPlayerInput,
    results: state.results,
    activePlayer: state.activePlayer,
    handleStartBlitz: flow.handleStartBlitz,
    handleSubmit: interaction.handleSubmit,
    isListening: state.isListening,
    startListening: state.startListening,
    stopListening: state.stopListening,
    lang: state.lang,
    setLang: state.setLang
  };
};
