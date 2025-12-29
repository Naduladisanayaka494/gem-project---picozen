'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@radix-ui/themes';

export default function NavLink(props: {
    children?: React.ReactNode;
    isRoot?: boolean;
    className?: string;
    href: string;
}) {
    const pathname = usePathname();
    const isActive = pathname === props.href; // exact match
    const isOnRoot = pathname === '/';

    if (isActive || (isOnRoot && props.isRoot)) {
        return (
            <Button variant={'soft'} asChild>
                <Link href={props.href}>{props.children}</Link>
            </Button>
        );
    } else {
        return (
            <Button variant={'soft'} asChild className={'!bg-transparent'}>
                <Link href={props.href}>{props.children}</Link>
            </Button>
        );
    }
}
