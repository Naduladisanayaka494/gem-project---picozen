import { LogLayer } from 'loglayer';
import pino from 'pino';
import { PinoTransport } from '@loglayer/transport-pino';

export function getLogger(env: AppEnv) {
    let activeLevel: 'info' | 'trace' = 'info';

    //TODO switch to sentry transport on production

    if (env.IS_DEV) {
        activeLevel = 'trace';
    }

    const p = pino({
        level: activeLevel
    });

    const log = new LogLayer({
        transport: new PinoTransport({
            logger: p
        })
    });

    // TODO pass .withContext here with the trace info

    return log;
}
