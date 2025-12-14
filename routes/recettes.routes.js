// Le router a besoin des fonctions du controller pour les dispacher
const {
  listRecipes,
  getRecipe,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  searchRecipe,
} = require('../controllers/recettes.controller');

// La fonction router (exportée car utilisée dans index.js)
module.exports = async function recettesRouter(req, res, pathname, method, query) {
      console.log('🔍 Router appelé:', method, pathname);
  // Ici le router fait son travail à savoir rediriger vers la bonne méthode du controller 
  // en fonction de la route et de la méthode

  // Pour chaque route, on appel la méthode du controller correspondante
  // Et on retourne true pour indiquer que la route a été gérée
  if (pathname === '/api/recipes/search' && method === 'GET') {
    searchRecipe(res, query);
    return true;
  }

  if (pathname === '/api/recipes') { 
    if (method === 'GET') {
      listRecipes(res);
      return true;
    }
    if (method === 'POST') {
        console.log('📝 POST détecté, appel createRecipe');
      await createRecipe(req, res);
      return true;
    }
  }

  if (pathname.startsWith('/api/recipes/')) {
    const id = Number(pathname.split('/')[3]);
    if (Number.isNaN(id)) return false;

    if (method === 'GET') {
      getRecipe(res, id);
      return true;
    }
    if (method === 'PUT') {
      await updateRecipe(req, res, id);
      return true;
    }
    if (method === 'DELETE') {
      deleteRecipe(res, id);
      return true;
    }
  }

  if (pathname?.startsWith('/api/recipes')) {
    const handled = await recettesRouter(req, res, pathname, method, query);
    if (handled) return;
  }

  return false;
};