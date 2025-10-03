import { createServer, Model } from 'miragejs';

createServer({
  models: {
    todos : Model
  },

  seeds(server) {
    server.create('todo', { label: 'Fazer Café', complete: false });
    server.create('todo', { label: 'Ir para academia', complete: false });
  },

  routes() {
    this.namespace = 'api';

    // GET - listar todos
    this.get('/todos', (schema) => {
      return schema.todo.all();
    });

    // POST - criar novo todo
    this.post('/todos', (schema, request) => {
      let attrs = JSON.parse(request.requestBody);
      return schema.todo.create(attrs);
    });

    // DELETE - remover um todo pelo ID
    this.delete('/todos/:id', (schema, request) => {
      let id = request.params.id;
      return schema.todo.find(id)?.destroy();
    });

    // PUT ou PATCH - atualizar um todo pelo ID
    this.patch('/todos/:id', (schema, request) => {
      let id = request.params.id;
      let newAttrs = JSON.parse(request.requestBody);
      let todo = schema.todo.find(id);
      return todo?.update(newAttrs);
    });
  }
});
