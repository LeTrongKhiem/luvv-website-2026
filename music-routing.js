(function (root, factory) {
    const api = factory();

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    } else {
        root.MusicRouting = api;
    }
}(typeof self !== 'undefined' ? self : this, function () {
    function getTrackForContext(context, musicConfig) {
        const tracks = musicConfig && musicConfig.tracks;
        const contextTrack = tracks && tracks[context];

        if (typeof contextTrack === 'string' && contextTrack.trim()) {
            return contextTrack;
        }

        return musicConfig && typeof musicConfig.musicUrl === 'string'
            ? musicConfig.musicUrl
            : '';
    }

    return {
        getTrackForContext
    };
}));
