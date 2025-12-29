import { ReactNode } from 'react';
import { Href, Redirect } from 'expo-router';

export default function ProtectedRoute(props: {
    allow: boolean;
    redirectPath: Href;
    children: ReactNode;
}) {
    const { allow, redirectPath, children } = props;

    if (allow) {
        return <>{children}</>;
    } else {
        return <Redirect href={redirectPath} />;
    }
}
