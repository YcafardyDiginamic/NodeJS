const { getUserFavoriteRecipe, updateUserFavoriteRecipeContent } = require('../services/users.service');
const { sendJson, notFound, parseBody } = require('../utils/utils');


const getFavoriteRecipe = (res, userId) => {
  const recipe = getUserFavoriteRecipe(userId);
  
  if (!recipe) {
    return notFound(res); // User ou recette introuvable
  }
  
  return sendJson(res, 200, recipe);
};

const updateFavoriteRecipe = async (req, res, userId, recipeId) => {
  try {
    const body = await parseBody(req);
    
    const updatedRecipe = updateUserFavoriteRecipeContent(userId, recipeId, body);
    
    if (!updatedRecipe) return notFound(res); // User ou recette introuvable, ou pas sa favorite
    
    return sendJson(res, 200, updatedRecipe);
    
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
};

module.exports = {
  getFavoriteRecipe,
  updateFavoriteRecipe,
};