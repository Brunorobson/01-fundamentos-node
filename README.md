# Fundamentos de Node.js

Exercícios de HTTP, roteamento, persistência em JSON, buffers e streams usando módulos nativos do Node.js.

## API de usuários

A aplicação em [src/](src/) expõe listagem e criação em `/users`, além de edição e exclusão em `/users/:id`. Os registros ficam em [db.json](db.json).

```bash
npm run dev
# Em outro terminal:
curl http://localhost:3333/users
```

## Streams

[streams/](streams/) contém exemplos independentes de leitura e transformação de dados, buffers e envio de dados por HTTP. Para executar o exemplo de buffers, use `node streams/buffer.js`.
