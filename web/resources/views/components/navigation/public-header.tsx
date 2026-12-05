import AppWordmark from '@/components/branding/app-wordmark';
import { ThemeToggle } from '@/components/navigation/theme-toggle';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { assets } from '@/config/assets';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, House, LayoutDashboard, Menu, Search, ShoppingBag, ShoppingCart, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import '../../../css/reference-marketplace.css';
import '../../../css/storefront-home-reference.css';

export default function PublicHeader({ home = false }: { home?: boolean }) {
    const {
        props: { auth },
        url,
    } = usePage<SharedData>();
    const query = new URLSearchParams(url.split('?')[1] ?? '');
    const currentSearch = query.get('search') ?? '';
    const [search, setSearch] = useState(currentSearch);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 1101px)');
        const closeOnDesktop = () => {
            if (desktop.matches) setMenuOpen(false);
        };
        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);
    useEffect(() => {
        setSearch(currentSearch);
        setMenuOpen(false);
    }, [currentSearch, url]);
    return (
        <header className="reference-header">
            {home && (
                <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                    <SheetTrigger asChild>
                        <button type="button" className="home-menu-toggle reference-icon" aria-label="Open navigation">
                            <Menu aria-hidden="true" />
                        </button>
                    </SheetTrigger>
                    <SheetContent
                        side="left"
                        className="bg-card text-card-foreground flex h-dvh w-[min(19rem,calc(100vw-2rem))] flex-col gap-0 overflow-hidden rounded-r-3xl p-0 sm:max-w-none"
                    >
                        <div className="border-b px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pr-14 pb-4">
                            <SheetTitle className="flex items-center gap-2">
                                <img src={assets.brand.logo} width={32} height={32} alt="" />
                                <AppWordmark className="text-base" />
                            </SheetTitle>
                            <SheetDescription className="mt-2 text-xs leading-relaxed">Local finds. Everyday favorites.</SheetDescription>
                        </div>
                        <nav aria-label="Mobile navigation" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain p-3">
                            {[
                                { href: '/', label: 'Home', icon: House },
                                { href: '/shop', label: 'Shop', icon: ShoppingBag },
                                { href: route('dashboard'), label: 'Track Order', icon: Truck },
                            ].map((item) => {
                                const active = url.split('?')[0] === item.href;
                                return (
                                    <SheetClose asChild key={item.label}>
                                        <Link
                                            href={item.href}
                                            aria-current={active ? 'page' : undefined}
                                            className={cn(
                                                'hover:bg-accent focus-visible:ring-ring flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none',
                                                active && 'bg-accent text-primary font-semibold',
                                            )}
                                        >
                                            <item.icon aria-hidden="true" className="size-[18px] shrink-0" />
                                            {item.label}
                                            {active && <span aria-hidden="true" className="bg-primary ml-auto size-1.5 rounded-full" />}
                                        </Link>
                                    </SheetClose>
                                );
                            })}
                        </nav>
                        <div className="bg-accent/40 grid shrink-0 gap-2 border-t px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                            <p className="text-muted-foreground text-xs leading-relaxed">
                                {auth.user ? 'Your LubosMart account' : 'Find your next local favorite.'}
                            </p>
                            <SheetClose asChild>
                                <Link
                                    href={auth.user ? route('dashboard') : route('login')}
                                    className="bg-primary text-primary-foreground focus-visible:ring-ring flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                                >
                                    {auth.user ? <LayoutDashboard aria-hidden="true" className="size-5" /> : null}
                                    {auth.user ? 'Open dashboard' : 'Sign In / Sign Up'}
                                    <ArrowRight aria-hidden="true" className="size-4" />
                                </Link>
                            </SheetClose>
                        </div>
                    </SheetContent>
                </Sheet>
            )}
            <Link href="/" className="reference-brand" aria-label="LubosMart home">
                <img src={assets.brand.logo} width={44} height={44} alt="" />
                <AppWordmark />
            </Link>
            <nav id={home ? 'home-navigation' : undefined} aria-label="Main navigation" className="reference-nav">
                <Link href="/" aria-current={url === '/' ? 'page' : undefined}>
                    Home
                </Link>
                <Link href="/shop" aria-current={url.split('?')[0] === '/shop' ? 'page' : undefined}>
                    Shop
                </Link>
                {!home && <Link href="/#shop-categories">Categories</Link>}
                <Link href={route('dashboard')}>Track Order</Link>
                {home && !auth.user && (
                    <Link className="home-mobile-account" href={route('login')}>
                        Sign In / Sign Up
                    </Link>
                )}
                {home && auth.user && (
                    <Link className="home-mobile-account" href={route('dashboard')}>
                        Dashboard
                    </Link>
                )}
            </nav>
            {home && (
                <form
                    role="search"
                    aria-label="Search the marketplace"
                    className="home-navbar-search"
                    onSubmit={(event) => {
                        event.preventDefault();
                        const filters = url.split('?')[0] === '/shop' ? Object.fromEntries(query) : {};
                        delete filters.page;
                        router.get('/shop', { ...filters, search: search.trim() }, { preserveScroll: true });
                    }}
                >
                    <label htmlFor="home-search" className="sr-only">
                        Search products
                    </label>
                    <Search size={18} aria-hidden="true" />
                    <input
                        id="home-search"
                        name="search"
                        type="search"
                        maxLength={100}
                        placeholder="Search products"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                    <button type="submit" className="reference-button">
                        Search
                    </button>
                </form>
            )}
            <div className="reference-account">
                {!home && (
                    <Link href="/shop" aria-label="Search products" className="reference-icon">
                        <Search size={21} aria-hidden="true" />
                    </Link>
                )}
                <ThemeToggle />
                <Link href={route('cart')} aria-label="Shopping cart" className="reference-icon">
                    <ShoppingCart size={21} aria-hidden="true" />
                </Link>
                {auth.user ? (
                    <Link className="reference-button" href={route('dashboard')}>
                        Dashboard
                    </Link>
                ) : (
                    <>
                        <Link
                            className="reference-button reference-button-outline"
                            href={route('login')}
                            aria-current={url.split('?')[0] === '/login' ? 'page' : undefined}
                        >
                            Sign In
                        </Link>
                        <Link
                            className="reference-button"
                            href={route('register')}
                            aria-current={url.split('?')[0] === '/register' ? 'page' : undefined}
                        >
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </header>
    );
}
