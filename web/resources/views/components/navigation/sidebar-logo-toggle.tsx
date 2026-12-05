import AppLogoIcon from '@/components/branding/app-logo-icon';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';

export function SidebarLogoToggle({ className, mobileLogo = false }: { className?: string; mobileLogo?: boolean }) {
    const { isMobile, openMobile, state, toggleSidebar } = useSidebar();
    const expanded = isMobile ? openMobile : state === 'expanded';
    const label = isMobile ? (expanded ? 'Close navigation' : 'Open navigation') : expanded ? 'Collapse navigation' : 'Expand navigation';

    return (
        <button
            type="button"
            onClick={toggleSidebar}
            aria-label={label}
            aria-expanded={expanded}
            data-mobile-navigation-trigger={isMobile || undefined}
            title={label + ' (Ctrl+B)'}
            className={cn(
                'hover:bg-accent focus-visible:ring-ring flex size-11 shrink-0 items-center justify-center rounded-xl focus-visible:ring-2 focus-visible:outline-none',
                className,
            )}
        >
            {isMobile && !mobileLogo ? <Menu aria-hidden="true" className="size-6" /> : <AppLogoIcon className="size-10" />}
        </button>
    );
}
