'use client';

import { Card, Flex, Heading, Spinner, Text } from '@radix-ui/themes';
import { use, useEffect, useState } from 'react';

export default function AppRedirectCard(props: { loginURL: Promise<string> }) {
    const url = use(props.loginURL);
    const [redirectAttempted, setRedirectAttempted] = useState(false);

    useEffect(() => {
        if (url && !redirectAttempted) {
            setRedirectAttempted(true);
            window.location.replace(url);
        }
    }, [url]);

    return (
        <Card my={'auto'} mx={'auto'} className={'w-full max-w-96'}>
            <Flex direction={'column'} p={'2'}>
                <Heading size={'3'}>Redirecting to App... </Heading>
                <Text size={'3'} mt={'0'}>
                    Please wait while we redirect you to the app.
                </Text>
                <Spinner my={'3'} />
                <Text size={'2'} color={'gray'} mt={'2'}>
                    if you are not redirected automatically, please click{' '}
                    <a href={'https://www.google.com'} className={'underline'}>
                        here
                    </a>{' '}
                    to redirect to app
                </Text>
            </Flex>
        </Card>
    );
}
