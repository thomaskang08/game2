import { create } from 'zustand';

const useEvidenceStore = create(set => ({
  // Map of person ID to array of evidence
  evidences: {},

  // Actions
  addEvidence: (personId, evidence) =>
    set(state => ({
      evidences: {
        ...state.evidences,
        [personId]: [
          ...(state.evidences[personId] || []),
          {
            id: `${personId}-${Date.now()}`,
            name: evidence.name,
            type: evidence.type, // 'image' or 'text'
            imageUrl: evidence.imageUrl || null,
            text: evidence.text || null,
            source: evidence.source || null,
            timestamp: Date.now(),
          },
        ],
      },
    })),

  removeEvidence: (personId, evidenceId) =>
    set(state => ({
      evidences: {
        ...state.evidences,
        [personId]: (state.evidences[personId] || []).filter(
          evidence => evidence.id !== evidenceId
        ),
      },
    })),

  getEvidencesByPerson: personId => {
    const state = useEvidenceStore.getState();
    return state.evidences[personId] || [];
  },

  getAllEvidences: () => {
    const state = useEvidenceStore.getState();
    return state.evidences;
  },

  clearEvidencesForPerson: personId =>
    set(state => ({
      evidences: {
        ...state.evidences,
        [personId]: [],
      },
    })),
}));

export default useEvidenceStore;
