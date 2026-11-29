import worker from "./"

Bun.serve({
    fetch: async (req) => {
        return await worker.fetch(req as unknown as Parameters<typeof worker.fetch>[0], { DISCORD_PUBLIC_KEY: "ffd172075f43b59964cdb27b705d36b3334b6a966ff63392f154d68622d62961" }, {
            waitUntil: (promise) => promise,
            passThroughOnException: () => { },
            exports: {},
            props: {},
            mapVirtualHost: () => "",
            tracing: {
                enterSpan: <T,>() => ({ end: () => { } }) as T,
                startActiveSpan: <T,>() => ({ end: () => { } }) as T,
                startSpan: <T,>() => ({ end: () => { } }) as T,
                getActiveSpan: <T,>() => ({} as T),
                withActiveSpan: <T,>() => ({} as T),
                Span: class {
                    end() { }
                // biome-ignore lint/suspicious/noExplicitAny: im not making a full shim omg
                } as any,
            },
            abort: () => { },
        }
        );
    }
})