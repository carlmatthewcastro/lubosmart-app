import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowRight, Heart, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import '../../../css/isabella-surprise.css';
import { playIsabellaJingle } from './isabella-jingle';

export default function IsabellaSurprise() {
    const [open, setOpen] = useState(false);
    const [muted, setMuted] = useState(false);
    const sound = useRef<ReturnType<typeof playIsabellaJingle> | null>(null);

    const stopSound = () => {
        sound.current?.stop();
        sound.current = null;
    };
    const startSound = () => {
        stopSound();
        sound.current = playIsabellaJingle(() => setMuted(true));
    };
    useEffect(() => () => sound.current?.stop(), []);

    function changeOpen(next: boolean) {
        if (!next) stopSound();
        setOpen(next);
    }
    const taps = useRef({ count: 0, last: 0 });
    const trigger = useRef<HTMLButtonElement>(null);

    function discover(event: MouseEvent<HTMLButtonElement>) {
        const now = performance.now();
        const count = now - taps.current.last > 4000 ? 1 : taps.current.count + 1;
        taps.current = { count, last: now };
        if (count < 5) return;
        taps.current = { count: 0, last: 0 };
        if (event.isTrusted && !muted) startSound();
        setOpen(true);
    }

    return (
        <>
            <button
                ref={trigger}
                type="button"
                aria-label="Explore the marketplace illustration"
                onClick={discover}
                className="focus-visible:ring-ring absolute inset-0 z-10 cursor-pointer touch-manipulation rounded-2xl border-0 bg-transparent focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:outline-none"
            />
            <Dialog open={open} onOpenChange={changeOpen}>
                <DialogContent
                    className="isabella-surprise max-w-[400px] gap-0 rounded-3xl p-5 text-center sm:p-6"
                    onCloseAutoFocus={(event) => {
                        event.preventDefault();
                        trigger.current?.focus();
                    }}
                >
                    <div className="isabella-confetti" aria-hidden="true">
                        {Array.from({ length: 14 }, (_, index) => (
                            <span key={index} style={{ '--piece': index } as React.CSSProperties} />
                        ))}
                    </div>
                    <button
                        type="button"
                        aria-label={muted ? 'Unmute surprise sound' : 'Mute surprise sound'}
                        aria-pressed={!muted}
                        onClick={(event) => {
                            if (muted) {
                                setMuted(false);
                                if (event.isTrusted) startSound();
                            } else {
                                setMuted(true);
                                stopSound();
                            }
                        }}
                        className="text-muted-foreground hover:bg-accent hover:text-primary focus-visible:ring-ring absolute top-3 left-3 flex size-11 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
                    >
                        {muted ? <VolumeX aria-hidden="true" className="size-4" /> : <Volume2 aria-hidden="true" className="size-4" />}
                    </button>
                    <DialogHeader className="items-center gap-0 space-y-0 pt-8 pr-0 text-center">
                        <span className="bg-accent text-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium">
                            <Sparkles aria-hidden="true" className="size-3.5" />A little LubosMart surprise.
                        </span>
                        <DialogTitle className="mt-3 text-[23px] leading-tight font-semibold tracking-tight sm:text-2xl">
                            Pawsitively happy!
                        </DialogTitle>
                        <DialogDescription className="mt-2 text-[13px] leading-relaxed">You found Isabella's secret happy place!</DialogDescription>
                    </DialogHeader>
                    <div className="isabella-stage">
                        <span className="isabella-heart isabella-heart-left" aria-hidden="true">
                            <Heart />
                        </span>
                        <span className="isabella-heart isabella-heart-right" aria-hidden="true">
                            <Heart />
                        </span>
                        <Sparkles className="isabella-sparkle isabella-sparkle-left" aria-hidden="true" />
                        <Sparkles className="isabella-sparkle isabella-sparkle-right" aria-hidden="true" />
                        <img
                            src="/images/easter-eggs/isabella.png"
                            width={1060}
                            height={1445}
                            alt="Isabella, a happy golden dog wearing a pink and black harness"
                        />
                    </div>
                    <p className="text-foreground text-sm font-semibold">A little joy for your shopping day.</p>
                    <p className="text-muted-foreground mx-auto mt-2 max-w-72 text-xs leading-relaxed">
                        Sending you happy paws, tail wags, and good vibes!
                    </p>
                    <DialogClose asChild>
                        <Button className="mt-4 min-h-11 w-full gap-2 rounded-xl py-2 text-[13px] font-medium">
                            Continue happy shopping <ArrowRight aria-hidden="true" className="size-4" />
                        </Button>
                    </DialogClose>
                    <p className="text-muted-foreground mt-3 text-[11px]">Made with love by LubosMart {'\u2661'}</p>
                </DialogContent>
            </Dialog>
        </>
    );
}
