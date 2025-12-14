// import de la logique métier

const {
  getAllRecipes,
  getRecipesById,
  create,
  update,
  remove,
  search,
} = require('../services/recettes.service');

// import de la gestion des réponse

const { sendJson, notFound, parseBody } = require('../utils/utils');

// Liste toutes les recettes
const listRecipes = (res) => sendJson(res, 200, getAllRecipes());

// Récupère une recette par son id
const getRecipe = (res, id) => {
  const recipe = getRecipesById(id);
  if (!recipe) return notFound(res);
  return sendJson(res, 200, recipe);
};

// Ajoute une nouvelle recette
const createRecipe = async (req, res) => {
  try {
    const body = await parseBody(req);
    
    console.log('Body reçu:', body);
    console.log('Type de isVegetarian:', typeof body.isVegetarian);
    console.log('Valeur de isVegetarian:', body.isVegetarian);
    
    if (!body.name || !body.difficulty || !body.ingredients || typeof body.isVegetarian !== 'boolean') {
      return sendJson(res, 400, { error: 'name, difficulty, ingredients, isVegetarian requis' });
    }
    
    const created = create(body);
    console.log('Objet créé:', created);
    
    return sendJson(res, 201, created);
  } catch (err) {
    console.error('Erreur:', err);
    return sendJson(res, 400, { error: err.message });
  }
};

// Met à jour une recette par son id
const updateRecipe = async (req, res, id) => {
  try {
    const body = await parseBody(req);
    const updated = update(id, body);
    if (!updated) return notFound(res);
    return sendJson(res, 200, updated);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
};

// Supprime une recette par son id
const deleteRecipe = (res, id) => {
  const deleted = remove(id);
  if (!deleted) return notFound(res);
  return sendJson(res, 204);
};

// Recherche de recettes avec filtres
const searchRecipe = (res, query) => {
  const results = search(query);
  return sendJson(res, 200, results);
};

module.exports = {
  listRecipes,
  getRecipe,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  searchRecipe,
};