'use client';

import { Card, Flex, Heading, Spinner, Text } from '@radix-ui/themes';

export default function SigningInCard() {
    return (
        <Card my={'auto'} mx={'auto'} className={'w-full max-w-96'}>
            <Flex direction={'column'} p={'2'}>
                <Heading size={'3'}>Signing you in…</Heading>
                <Text size={'3'} mt={'0'}>
                    Please wait while we sign you in.
                </Text>
                <Spinner my={'3'} />
            </Flex>
        </Card>
    );
}
