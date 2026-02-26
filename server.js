require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// ==========================
// 🔌 Connexion à MongoDB
// ==========================



// ==================================================
// 1️⃣ Créer et sauvegarder une personne
// ==================================================
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Abdoulaye",
    age: 25,
    favoriteFoods: ["thieboudienne", "chicken"]
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 2️⃣ Créer plusieurs personnes
// ==================================================
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 3️⃣ Trouver toutes les personnes par nom
// ==================================================
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 4️⃣ Trouver une personne par aliment favori
// ==================================================
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 5️⃣ Trouver une personne par ID
// ==================================================
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 6️⃣ Ajouter "hamburger" puis sauvegarder
// ==================================================
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};


// ==================================================
// 7️⃣ Mise à jour avec findOneAndUpdate
// ==================================================
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return done(err);
      done(null, data);
    }
  );
};


// ==================================================
// 8️⃣ Supprimer par ID
// ==================================================
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};


// ==================================================
// 9️⃣ Supprimer toutes les personnes nommées Mary
// ==================================================
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    done(null, result);
  });
};


// ==================================================
// 🔟 Recherche avancée
// ==================================================
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burrito" })
    .sort("name")
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });

    //=======
    // Test simple : compter les documents dans la collection "people"
mongoose.connection.once("open", () => {
  mongoose.connection.db.collection("people").countDocuments((err, count) => {
    if (err) return console.log("❌ Erreur test :", err);
    console.log("📊 Connexion OK ! Nombre de documents :", count);
  });
});
//=======
// ==========================
// server.js - Projet Mongoose
// ==========================

require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// ==========================
// 🔌 Connexion à MongoDB
// ==========================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch(err => console.log("❌ Erreur :", err));

// Test simple de connexion
mongoose.connection.once("open", () => {
  console.log("📊 Connexion test OK !");
});

// ==========================
// 1️⃣ Créer et sauvegarder une personne
// ==========================
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Abdoulaye",
    age: 25,
    favoriteFoods: ["thieboudienne", "chicken"]
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 2️⃣ Créer plusieurs personnes
// ==========================
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 3️⃣ Trouver toutes les personnes par nom
// ==========================
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 4️⃣ Trouver une personne par aliment favori
// ==========================
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 5️⃣ Trouver une personne par ID
// ==========================
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 6️⃣ Ajouter "hamburger" puis sauvegarder
// ==========================
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// ==========================
// 7️⃣ Mise à jour avec findOneAndUpdate
// ==========================
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return done(err);
      done(null, data);
    }
  );
};

// ==========================
// 8️⃣ Supprimer par ID
// ==========================
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==========================
// 9️⃣ Supprimer toutes les personnes nommées Mary
// ==========================
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    done(null, result);
  });
};

// ==========================
// 🔟 Recherche avancée : burritos, tri, limite, select
// ==========================
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burrito" })
    .sort("name")
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

// ==========================
// 📌 Exemples d’utilisation
// ==========================

// createAndSavePerson((err, data) => console.log(data));
// createManyPeople([{name:"John", age:30, favoriteFoods:["pizza"]},{name:"Mary", age:22, favoriteFoods:["salad"]}], (err,data)=>console.log(data));
// findPeopleByName("John", (err,data)=>console.log(data));
// findOneByFood("burrito", (err,data)=>console.log(data));
// findPersonById("TON_ID_ICI", (err,data)=>console.log(data));
// findEditThenSave("TON_ID_ICI", (err,data)=>console.log(data));
// findAndUpdate("John", (err,data)=>console.log(data));
// removeById("TON_ID_ICI", (err,data)=>console.log(data));
// removeManyPeople((err,data)=>console.log(data));
// queryChain((err,data)=>console.log(data));

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

/// ==========================
createAndSavePerson((err, data) => {
  if (err) return console.log("❌ Erreur :", err);
  console.log("📌 Personne ajoutée :", data);
});
};