import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Heart, PartyPopper, Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import '../../../css/isabella-surprise.css';

export default function IsabellaSurprise() {
    const [open, setOpen] = useState(false);
    const [dancing, setDancing] = useState(true);
    const taps = useRef({ count: 0, last: 0 });
    const trigger = useRef<HTMLButtonElement>(null);

    function discover() {
        const now = performance.now();
        const count = now - taps.current.last > 4000 ? 1 : taps.current.count + 1;
        taps.current = { count, last: now };
        if (count < 5) return;
        taps.current = { count: 0, last: 0 };
        setDancing(true);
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
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent
                    className="isabella-surprise gap-5 text-center"
                    onCloseAutoFocus={(event) => {
                        event.preventDefault();
                        trigger.current?.focus();
                    }}
                >
                    <DialogHeader className="items-center gap-2 pt-4 pr-0 text-center">
                        <span className="bg-accent text-primary inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
                            <PartyPopper aria-hidden="true" className="size-4" />A little hidden happiness
                        </span>
                        <DialogTitle className="text-2xl leading-tight sm:text-3xl">You found an Easter egg!</DialogTitle>
                        <DialogDescription className="max-w-xs text-sm leading-relaxed">
                            Isabella is dancing just for you! A little happy surprise, with lots of love and tail wags.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="isabella-stage" data-dancing={dancing}>
                        <span className="isabella-heart isabella-heart-left" aria-hidden="true">
                            <Heart />
                        </span>
                        <span className="isabella-heart isabella-heart-right" aria-hidden="true">
                            <Heart />
                        </span>
                        <img
                            src="/images/easter-eggs/isabella.png"
                            width={1060}
                            height={1445}
                            alt="Isabella, a happy golden dog wearing a pink and black harness"
                        />
                    </div>
                    <p className="text-muted-foreground text-sm">One tiny discovery. A whole lot of joy.</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Button variant="outline" onClick={() => setDancing(!dancing)} aria-pressed={!dancing}>
                            {dancing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                            {dancing ? 'Pause dance' : 'Keep dancing'}
                        </Button>
                        <DialogClose asChild>
                            <Button>Back to shopping</Button>
                        </DialogClose>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
