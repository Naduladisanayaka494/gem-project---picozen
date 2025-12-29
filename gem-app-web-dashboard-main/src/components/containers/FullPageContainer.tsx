import { ReactNode } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cn } from '@/lib/utils';

export default function FullPageContainer(props: {
    children?: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                {
                    'w-full min-h-dvh': true
                },
                props.className
            )}
        >
            {props.children}
        </div>
    );
}
