const { getFavoriteRecipe, updateFavoriteRecipe } = require('../controllers/users.controller');

module.exports = async function usersRouter(req, res, pathname, method) {
  console.log('🔍 Users Router:', method, pathname);
  
  // Route GET /api/users/:id/favoriteRecipe
  const match = pathname.match(/^\/api\/users\/(\d+)\/favoriteRecipe$/);
  if (match && method === 'GET') {
    const userId = Number(match[1]);
    getFavoriteRecipe(res, userId);
    return true;
  }

  // PUT /api/users/:id/favoriteRecipe/:recipeId
  const putMatch = pathname.match(/^\/api\/users\/(\d+)\/favoriteRecipe\/(\d+)$/);
  if (putMatch && method === 'PUT') {
    const userId = Number(putMatch[1]);
    const recipeId = Number(putMatch[2]);
    await updateFavoriteRecipe(req, res, userId, recipeId);
    return true;
  }

  return false;
};