// Importation de mongoose
const mongoose = require("mongoose");

// Création du schéma Person
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // Le nom est obligatoire
  },
  age: Number,
  favoriteFoods: [String] // Tableau de chaînes
});

// Exportation du modèle Person
module.exports = mongoose.model("Person", personSchema);