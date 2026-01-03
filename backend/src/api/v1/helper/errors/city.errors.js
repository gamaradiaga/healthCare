module.exports = Object.freeze({
  city: {
    REQUIRED: 'A city must have a name',
    MINLENGTH: 'A city name must have more or equal than 3 characters',
    MAXLENGTH: 'A city name must have less or equal than 150 characters',
    MATCH: 'A city name must have only letters [a-zA-Z], hyphens & spaces',
  },
  country: {
    VALID: 'A city should have a valid country',
  },
})
