'use client';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import React from 'react';

export default function TanStackQueryProvider() {
    const [queryClient] = React.useState(() => new QueryClient());
}
