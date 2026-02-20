import http from 'node:http'

const users = [];

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  const buffers = [];
  for await (const chunk of req) {
    buffers.push(chunk);
  }

  let body = null;

  try {
    const raw = Buffer.concat(buffers).toString();
    body = raw ? JSON.parse(raw) : null;
  } catch (err) {
    body = null;
  }

  // GET não precisa de body
  if (method === 'GET' && url === '/users') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(users));
  }

  if (method === 'POST' && url === '/users') {
    // validação básica
    if (!body || !body.name || !body.email) {
      res.writeHead(400);
      return res.end('Envie JSON com { "name": "...", "email": "..." }');
    }

    const { name, email } = body;

    users.push({
      id: users.length + 1,
      name,
      email,
    });

    res.writeHead(201, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'Usuário criado' }));
  }

  res.writeHead(404);
  return res.end('Not Found');
});

server.listen(3333);