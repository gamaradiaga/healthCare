const Speciality = require('../models/Speciality')

const getIds = (specialities) =>
  specialities.map(
    async (speciality) =>
      await Speciality.findOne({ speciality }).select('_id').lean(),
  )

const specialitiesIDS = async (specialities) =>
  Promise.all(getIds(specialities))

module.exports = specialitiesIDS
