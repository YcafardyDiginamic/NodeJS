const fs = require('fs');
const path = require('path');
const { getRecipesById, update} = require('./recettes.service'); // Import du service recettes

const USER_DB_PATH = path.join(__dirname, '..', 'data', 'user.json');

// Charger les users
const loadUsers = () => {
  try {
    const raw = fs.readFileSync(USER_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error(`Impossible de lire ${USER_DB_PATH}`, err);
    return [];
  }
};

let users = loadUsers();

// Récupère la recette favorite d'un user
const getUserFavoriteRecipe = (userId) => {
  const user = users.find(u => u.id === userId);
  if (!user) return null; // User pas trouvé
  
  const recipe = getRecipesById(user.favoriteRecipeId);
  return recipe; // Peut être null si recette n'existe pas
};

// Modifier la recette favorite d'un user (avec vérification)
const updateUserFavoriteRecipeContent = (userId, recipeId, payload) => {
  // 1. Trouver le user
  const user = users.find(u => u.id === userId);
  if (!user) return null; // User pas trouvé
  
  // 2. Vérifier que c'est bien SA recette favorite
  if (user.favoriteRecipeId !== recipeId) {
    return null; // Pas sa recette favorite
  }
  
  // 3. Modifier la recette (réutilise la fonction du service recettes)
  const updatedRecipe = update(recipeId, payload);
  return updatedRecipe; // null si recette pas trouvée, sinon l'objet recette
};

module.exports = {
  getUserFavoriteRecipe,
  updateUserFavoriteRecipeContent,
};