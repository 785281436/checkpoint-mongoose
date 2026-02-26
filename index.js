// Configuration de l'environnement
// On charge les variables d'environnement définies dans le fichier `.env`
require('dotenv').config();

// Import de Mongoose pour gérer la connexion et les modèles MongoDB
const mongoose = require('mongoose');

// Connexion à la base de données MongoDB Atlas à l'aide de l'URI stockée dans MONGO_URI
// Assurez-vous d'avoir défini MONGO_URI dans votre fichier `.env`
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ Connecté à MongoDB Atlas avec Mongoose');
  })
  .catch((err) => {
    console.error('❌ Erreur de connexion à MongoDB :', err);
  });

// ---------------------------------------------------------------------------
// Définition du schéma et du modèle Person
// ---------------------------------------------------------------------------

// Schéma Person : définit la structure d'un document "personne" dans MongoDB
const personSchema = new mongoose.Schema({
  // Nom obligatoire, de type String
  name: {
    type: String,
    required: true,
    trim: true,
  },
  // Âge optionnel, de type Number
  age: {
    type: Number,
    min: 0,
  },
  // Tableau de chaînes représentant les aliments favoris
  favoriteFoods: {
    type: [String],
    default: [],
  },
});

// Création du modèle Person à partir du schéma
const Person = mongoose.model('Person', personSchema);

// ---------------------------------------------------------------------------
// 1) Créer et sauvegarder un enregistrement d'un modèle
// ---------------------------------------------------------------------------

/**
 * Crée une personne unique et la sauvegarde dans la base de données.
 * @param {Function} done Callback Node classique (err, data)
 */
const createAndSavePerson = (done) => {
  // On crée une nouvelle instance de Person avec des valeurs d'exemple
  const person = new Person({
    name: 'John Doe',
    age: 30,
    favoriteFoods: ['pizza', 'pasta'],
  });

  // On sauvegarde la personne dans la base de données
  person.save((err, data) => {
    if (err) {
      console.error('Erreur lors de la sauvegarde de la personne :', err);
      return done(err);
    }
    // On renvoie le document sauvegardé via le callback
    return done(null, data);
  });
};

// ---------------------------------------------------------------------------
// 2) Créer plusieurs enregistrements avec Model.create()
// ---------------------------------------------------------------------------

/**
 * Crée plusieurs personnes à partir d'un tableau d'objets.
 * @param {Array<Object>} arrayOfPeople Tableau de personnes à créer
 * @param {Function} done Callback Node classique (err, data)
 */
const createManyPeople = (arrayOfPeople, done) => {
  // Model.create enregistre directement tous les documents fournis
  Person.create(arrayOfPeople, (err, people) => {
    if (err) {
      console.error('Erreur lors de la création de plusieurs personnes :', err);
      return done(err);
    }
    return done(null, people);
  });
};

// ---------------------------------------------------------------------------
// 3) Utiliser model.find() pour rechercher par nom
// ---------------------------------------------------------------------------

/**
 * Trouve toutes les personnes ayant un nom donné.
 * @param {String} personName Nom à rechercher
 * @param {Function} done Callback Node classique (err, data)
 */
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) {
      console.error('Erreur lors de la recherche de personnes par nom :', err);
      return done(err);
    }
    return done(null, people);
  });
};

// ---------------------------------------------------------------------------
// 4) Utiliser model.findOne() pour rechercher par aliment favori
// ---------------------------------------------------------------------------

/**
 * Trouve une seule personne qui a un certain aliment dans ses favoris.
 * @param {String} food Aliment favori à rechercher
 * @param {Function} done Callback Node classique (err, data)
 */
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) {
      console.error('Erreur lors de la recherche par aliment favori :', err);
      return done(err);
    }
    return done(null, person);
  });
};

// ---------------------------------------------------------------------------
// 5) Utiliser model.findById() pour rechercher par _id
// ---------------------------------------------------------------------------

/**
 * Trouve une personne par son identifiant MongoDB (_id).
 * @param {String} personId Identifiant de la personne
 * @param {Function} done Callback Node classique (err, data)
 */
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) {
      console.error('Erreur lors de la recherche par _id :', err);
      return done(err);
    }
    return done(null, person);
  });
};

// ---------------------------------------------------------------------------
// 6) Find, Edit, puis Save : ajouter "hamburger" aux favoriteFoods
// ---------------------------------------------------------------------------

/**
 * Ajoute "hamburger" aux aliments favoris d'une personne et sauvegarde.
 * @param {String} personId Identifiant de la personne
 * @param {Function} done Callback Node classique (err, data)
 */
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  // On trouve d'abord la personne par son _id
  Person.findById(personId, (err, person) => {
    if (err) {
      console.error('Erreur lors de la recherche pour mise à jour :', err);
      return done(err);
    }
    if (!person) {
      // Si aucune personne trouvée, on renvoie une erreur explicite
      const notFoundError = new Error('Personne non trouvée pour cet _id');
      console.error(notFoundError.message);
      return done(notFoundError);
    }

    // On ajoute "hamburger" au tableau des aliments favoris
    person.favoriteFoods.push(foodToAdd);

    // On sauvegarde le document mis à jour
    person.save((saveErr, updatedPerson) => {
      if (saveErr) {
        console.error('Erreur lors de la sauvegarde après mise à jour :', saveErr);
        return done(saveErr);
      }
      return done(null, updatedPerson);
    });
  });
};

// ---------------------------------------------------------------------------
// 7) findOneAndUpdate : mettre l'âge d'une personne à 20 ans
// ---------------------------------------------------------------------------

/**
 * Trouve une personne par son nom et met son âge à 20 ans.
 * Renvoie le document mis à jour.
 * @param {String} personName Nom de la personne
 * @param {Function} done Callback Node classique (err, data)
 */
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  // { new: true } permet de renvoyer le document mis à jour
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    (err, updatedPerson) => {
      if (err) {
        console.error('Erreur lors de findOneAndUpdate :', err);
        return done(err);
      }
      return done(null, updatedPerson);
    }
  );
};

// ---------------------------------------------------------------------------
// 8) findByIdAndRemove : supprimer une personne par _id
// ---------------------------------------------------------------------------

/**
 * Supprime une personne à partir de son _id.
 * @param {String} personId Identifiant de la personne
 * @param {Function} done Callback Node classique (err, data)
 */
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) {
      console.error('Erreur lors de la suppression par _id :', err);
      return done(err);
    }
    return done(null, removedPerson);
  });
};

// ---------------------------------------------------------------------------
// 9) remove() : supprimer toutes les personnes portant le nom "Mary"
// ---------------------------------------------------------------------------

/**
 * Supprime toutes les personnes dont le nom est "Mary".
 * @param {Function} done Callback Node classique (err, data)
 */
const removeManyPeople = (done) => {
  const nameToRemove = 'Mary';

  // remove() renvoie un objet décrivant le résultat, pas les documents supprimés
  Person.deleteMany({ name: nameToRemove }, (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression de nombreuses personnes :', err);
      return done(err);
    }
    return done(null, result);
  });
};

// ---------------------------------------------------------------------------
// 10) Requête chaînée : personnes qui aiment les burritos
// ---------------------------------------------------------------------------

/**
 * Trouve des personnes qui aiment les burritos, triées par nom,
 * limite à 2 résultats et masque le champ `age`.
 * @param {Function} done Callback Node classique (err, data)
 */
const queryChain = (done) => {
  const foodToSearch = 'burritos';

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 }) // tri croissant par nom
    .limit(2) // limite à 2 documents
    .select('-age') // exclut le champ age
    .exec((err, data) => {
      if (err) {
        console.error('Erreur lors de la requête chaînée :', err);
        return done(err);
      }
      return done(null, data);
    });
};

// ---------------------------------------------------------------------------
// Export des fonctions et du modèle pour réutilisation/test
// ---------------------------------------------------------------------------

module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};

