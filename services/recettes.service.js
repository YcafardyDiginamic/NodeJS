// lecture de fichier et chemin pour la gestion du json

const fs = require('fs');
const path = require('path');

// chemin vers le JSON (la database)
const DB_PATH = path.join(__dirname, '..', 'data', 'recettes.json');

// si il existe pas on le crée 

const ensureDb = () => {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, '[]');
  }
};

ensureDb();

// je crée mon tableau pour mes recettes

const loadRecipes = () =>{
    try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error(`Impossible de lire ${DB_PATH}, tableau vide`, err);
    return [];
  }
};

// je charge mon tableau avec mon json 

let recettes = loadRecipes();
let nextID = recettes.reduce((max, { id }) => Math.max(max, id || 0), 0) + 1;

//save database

const saveRecipes = () => {
  fs.writeFileSync(DB_PATH, JSON.stringify(recettes, null, 2));
};

// recuperation de toute les recetes

const getAllRecipes = () => recettes;

// recuperation de recettes par id

const getRecipesById = (id) => recettes.find((r) => r.id === id) || null;


// création de nouvelles recettes 

const create = (payload) => {
  const created = { id: nextID++, ...payload };
  recettes.push(created);
  saveRecipes();
  return created;
};

// mise a jour de recette par id

const update = (id, payload) => {
  const index = recettes.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const updated = { ...recettes[index], ...payload, id };
  recettes[index] = updated;
  saveRecipes();
  return updated;
};

// On supprime un ordinateur par son id
const remove = (id) => {
  const index = recettes.findIndex((r) => r.id === id);
  if (index === -1) return false;
  recettes.splice(index, 1);
  saveRecipes();
  return true;
};

// Recherche de toutes les recettes 
const search = (filters) => {

  let allrecipes = recettes;
  
  // Filtre végétarien
  if (filters.vegetarian !== undefined) {
    const isVeg = filters.vegetarian === 'true'; // Query params sont toujours des strings
    allrecipes = allrecipes.filter(r => r.isVegetarian === isVeg);
  }

  if (filters.ingredient) {
    const scopeIngredient = filters.ingredient.toLowerCase();

    allrecipes = allrecipes.filter(r => 
        r.ingredients.some(ing => 
            ing.toLowerCase().includes(scopeIngredient)
        )
    );
  }
  
  return allrecipes;
};

// On exporte les fonctions du service
module.exports = {
  getAllRecipes,
  getRecipesById,
  create,
  update,
  remove,
  search,
};
