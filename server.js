// server.js
const express = require("express");
require("./db"); // connect to database

const app = express();

app.use(express.json());

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Create and save a single person
const Person = require("./models/Person");

const person = new Person({
  name: "John",
  age: 25,
  favoriteFoods: ["pizza", "pasta"],
});

person.save(function (err, data) {
  if (err) {
    console.error(err);
  } else {
    console.log("Person saved:", data);
  }
});

const arrayOfPeople = [
  { name: "Mary", age: 30, favoriteFoods: ["salad"] },
  { name: "Paul", age: 22, favoriteFoods: ["burritos"] },
  { name: "Anna", age: 28, favoriteFoods: ["pizza", "burritos"] },
];

Person.create(arrayOfPeople, function (err, data) {
  if (err) {
    console.error(err);
  } else {
    console.log("People created:", data);
  }
});

function findPeopleByName(personName) {
  Person.find({ name: personName }, function (err, data) {
    if (err) return console.error(err);
    console.log(data);
  });
}

function findOneByFood(food) {
  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return console.error(err);
    console.log(data);
  });
}

function findPersonById(personId) {
  Person.findById(personId, function (err, data) {
    if (err) return console.error(err);
    console.log(data);
  });
}

function addHamburger(personId) {
  Person.findById(personId, function (err, person) {
    if (err) return console.error(err);

    person.favoriteFoods.push("hamburger");

    person.save(function (err, updatedPerson) {
      if (err) return console.error(err);
      console.log(updatedPerson);
    });
  });
}

function updateAgeByName(personName) {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // return updated document
    function (err, data) {
      if (err) return console.error(err);
      console.log(data);
    }
  );
}

function removePersonById(personId) {
  Person.findByIdAndRemove(personId, function (err, data) {
    if (err) return console.error(err);
    console.log("Removed:", data);
  });
}

function removeMary() {
  Person.remove({ name: "Mary" }, function (err, result) {
    if (err) return console.error(err);
    console.log(result);
  });
}

function queryBurritoLovers(done) {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })     // sort by name
    .limit(2)              // limit to 2 results
    .select("-age")        // hide age
    .exec(function (err, data) {
      done(err, data);
    });
}

