/** Original six-second marimba/bell phrase composed for Isabella; no sampled music. */
export function playIsabellaJingle(onBlocked: () => void) {
    let context: AudioContext;
    try {
        context = new AudioContext();
    } catch {
        onBlocked();
        return { stop() {} };
    }

    const master = context.createGain();
    master.gain.value = 0.25;
    master.connect(context.destination);
    const voices: OscillatorNode[] = [];
    let stopped = false;
    let finish: ReturnType<typeof setTimeout> | undefined;

    const stop = () => {
        if (stopped) return;
        stopped = true;
        clearTimeout(finish);
        master.gain.cancelScheduledValues(context.currentTime);
        master.gain.setValueAtTime(0, context.currentTime);
        voices.forEach((voice) => voice.stop());
        void context.close().catch(() => {});
    };

    // resume() runs inside the trusted tap/click, before any asynchronous work.
    void context
        .resume()
        .then(() => {
            if (stopped) return;
            if (context.state !== 'running') {
                stop();
                onBlocked();
                return;
            }
            const start = context.currentTime + 0.03;
            const note = (pitch: number, beat: number, duration: number, volume: number, type: OscillatorType = 'sine') => {
                const voice = context.createOscillator();
                const envelope = context.createGain();
                voice.type = type;
                voice.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
                const at = start + beat * 0.3;
                envelope.gain.setValueAtTime(0, at);
                envelope.gain.linearRampToValueAtTime(volume, at + 0.008);
                envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
                voice.connect(envelope);
                envelope.connect(master);
                voice.start(at);
                voice.stop(at + duration + 0.02);
                voices.push(voice);
            };
            // Bouncy C-major melody, soft wooden accompaniment and a final bell chord.
            [72, 76, 79, 76, 74, 77, 81, 79, 76, 79, 84, 83, 79, 76, 74, 72].forEach((pitch, beat) => {
                note(pitch, beat, 0.38, 0.2, 'triangle');
                note(pitch + 12, beat, 0.22, 0.035);
            });
            [48, 53, 55, 48].forEach((pitch, index) => note(pitch, index * 4, 0.7, 0.12));
            [72, 76, 79, 84].forEach((pitch) => note(pitch, 16, 1.2, 0.07));
            finish = setTimeout(stop, 6300);
        })
        .catch(() => {
            if (!stopped) {
                stop();
                onBlocked();
            }
        });

    return { stop };
}
