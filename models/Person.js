// models/Person.js
const mongoose = require("mongoose");

// Create Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is required
  },
  age: {
    type: Number,
  },
  favoriteFoods: {
    type: [String], // array of strings
  },
});

// Create Person Model
const Person = mongoose.model("Person", personSchema);

module.exports = Person;
