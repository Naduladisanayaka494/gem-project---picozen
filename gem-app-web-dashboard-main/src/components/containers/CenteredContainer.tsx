import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function CenteredContainer(props: {
    children?: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                {
                    'max-w-[1080px] mx-auto w-full': true
                },
                props.className
            )}
        >
            {props.children}
        </div>
    );
}
