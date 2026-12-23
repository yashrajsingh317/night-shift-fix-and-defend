import fastifyCors, { FastifyCorsOptions } from '@fastify/cors';
import Fastify from 'fastify';
import { setDefaultResultOrder } from 'node:dns';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// FIXME Switch to IPv6?
// https://github.com/nodejs/node/issues/40537#issuecomment-1237194449
// macOS Monterey displays IPv6 IP first instead of IPv4
setDefaultResultOrder('ipv4first');

const privateKey = readFileSync(path.join(__dirname, '.certs', 'createTestServer.key'));
const certificate = readFileSync(path.join(__dirname, '.certs', 'createTestServer.cert'));

interface Options {
  https?: boolean;
  http2?: boolean;
  corsOrigin?: FastifyCorsOptions['origin']; // https://stackoverflow.com/a/41075862

  /** Do not print Fastify errors to the console when throwing inside an handler */
  silenceErrors?: boolean;
}

const defaults = {
  silenceErrors: false,
  https: true,
  http2: false,
  corsOrigin: true
} as const;

// Why use Fastify instead of Express?
// Fastify uses async/await syntax and thus simplifies this implementation a lot
export function createTestServer(options?: Options) {
  const { silenceErrors, https, http2, corsOrigin } = { ...defaults, ...options };

  const server = Fastify({
    logger: false,

    // @ts-ignore
    // eslint-disable-next-line unicorn/no-null
    https: https ? { key: privateKey, cert: certificate } : null,

    // FIXME whatwg-fetch/jsdom does not support HTTP/2
    http2
  });

  // Needed by whatwg-fetch, not by Undici
  server.register(fastifyCors, { origin: corsOrigin });

  // ["To access the default handler, you can access instance.errorHandler"](https://www.fastify.io/docs/v4.10.x/Reference/Routes/#routes-options)
  // https://www.fastify.io/docs/v4.10.x/Reference/Server/#errorhandler
  const defaultErrorHandler = server.errorHandler;

  server.setErrorHandler((error, request, reply) => {
    // istanbul ignore else
    if (silenceErrors) {
      // Should be done before calling listen(): "Cannot call "setErrorHandler" when fastify instance is already started!"
      // https://github.com/fastify/fastify/blob/v4.10.2/lib/error-handler.js#L74
      reply.send(error);
    } else {
      // With the default error handler from Fastify we don't see
      // Jest errors from expect() inside handlers
      // https://www.fastify.io/docs/v4.10.x/Reference/Errors/#catching-uncaught-errors-in-fastify
      // https://github.com/fastify/fastify/blob/v4.10.2/lib/error-handler.js#L74
      // FYI Express needs the same hack: http://expressjs.com/en/guide/error-handling.html#the-default-error-handler
      // FYI http.createServer() doesn't need it
      process.stderr.write(error.stack!);
      defaultErrorHandler(error, request as any, reply as any); // FIXME as any because the types look wrong
    }
  });

  return server;
}
