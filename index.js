const http = require('http');
const { parse } = require('url');
// les routes
const recettesRouter = require('./routes/recettes.routes');
const usersRouter = require('./routes/users.routes');

const { notFound } = require('./utils/utils');

// On definit le port
const PORT = 3000;

// le server
const server = http.createServer(async (req, res) => {

  const { pathname, query } = parse(req.url, true);
  const method = req.method.toUpperCase();

  // On redirige la routes /recipes vers le router des recettes
  if (pathname?.startsWith('/api/recipes')) {
    const handled = await recettesRouter(req, res, pathname, method, query);
    // Si la route est gérée, on retourne
    if (handled) return;
  }

    // Router users
  if (pathname?.startsWith('/api/users')) {
    const handled = await usersRouter(req, res, pathname, method);
    if (handled) return;
  }

  notFound(res);
});

server.listen(PORT, () => {
  console.log(`API JSON BDD (Recette) sur http://localhost:${PORT}`);
});