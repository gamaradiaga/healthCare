const Role = require('../models/Role')

const getIds = (roles) =>
  roles.map(async (role) => await Role.findOne({ role }).select('_id').lean())

const rolesIDS = async (roles) => Promise.all(getIds(roles))

module.exports = rolesIDS
