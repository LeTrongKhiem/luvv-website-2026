(function (root, factory) {
    const api = factory();

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    } else {
        root.ApologyFlow = api;
    }
}(typeof self !== 'undefined' ? self : this, function () {
    const NOTE_IDS = ['what-happened', 'impact', 'repair'];
    const FEELINGS = ['still-angry', 'sad', 'ready-to-listen', 'need-space'];
    const CARE_CHOICES = ['talk-now', 'give-space', 'meet-and-hug', 'show-with-action', 'listen-first'];
    const RESPONSES = ['give-chance', 'need-time', 'want-to-say'];

    function createApologyState() {
        return {
            stage: 'check-in',
            feeling: null,
            openedNotes: [],
            careChoice: null,
            response: null
        };
    }

    function selectFeeling(state, feeling) {
        if (!FEELINGS.includes(feeling)) return state;

        return {
            ...state,
            stage: 'letters',
            feeling
        };
    }

    function openApologyNote(state, noteId) {
        if (!NOTE_IDS.includes(noteId) || state.openedNotes.includes(noteId)) return state;

        const openedNotes = [...state.openedNotes, noteId];
        return {
            ...state,
            stage: openedNotes.length === NOTE_IDS.length ? 'care' : 'letters',
            openedNotes
        };
    }

    function selectCareChoice(state, careChoice) {
        if (!CARE_CHOICES.includes(careChoice)) return state;

        return {
            ...state,
            stage: 'response',
            careChoice
        };
    }

    function selectResponse(state, response) {
        if (!RESPONSES.includes(response)) return state;

        return {
            ...state,
            stage: 'outcome',
            response
        };
    }

    return {
        NOTE_IDS,
        FEELINGS,
        CARE_CHOICES,
        RESPONSES,
        createApologyState,
        selectFeeling,
        openApologyNote,
        selectCareChoice,
        selectResponse
    };
}));
