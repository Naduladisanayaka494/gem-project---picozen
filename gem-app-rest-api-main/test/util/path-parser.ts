export function pathParser(endpoints: string[]) {
    const parsed = endpoints.map((e) => {
        const match = e.trim().match(/^(GET|POST|PUT|DELETE|PATCH)\s+(.+)$/i);
        if (!match) throw new Error(`Invalid endpoint string: "${e}"`);
        const [, method, path] = match;
        return { method: method.toUpperCase(), path };
    });

    return parsed;
}
