import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { environmentSchema, healthResponseSchema } from '@dr-notely/validation';

const config = environmentSchema.parse(process.env);

function sendJson(response: ServerResponse, statusCode: number, body: unknown): void {
  const payload = JSON.stringify(body);
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(payload),
  });
  response.end(payload);
}

export function requestHandler(request: IncomingMessage, response: ServerResponse): void {
  if (request.method === 'GET' && request.url === '/health') {
    sendJson(
      response,
      200,
      healthResponseSchema.parse({ service: 'api', status: 'ok', version: '0.1.0' }),
    );
    return;
  }

  sendJson(response, 404, { error: 'not_found' });
}

export function startServer(port = config.PORT) {
  const server = createServer(requestHandler);
  return server.listen(port, '127.0.0.1');
}

if (process.env.DR_NOTELY_START_SERVER === 'true') {
  startServer();
  console.log(`Dr Notely API listening on http://127.0.0.1:${config.PORT}`);
}
