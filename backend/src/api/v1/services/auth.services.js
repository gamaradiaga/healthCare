const User = require('../models/User')
const rolesIds = require('../helper/rolesIds')

const getDocumentByEmail = async (email) => {
  console.log(email)
  return await User.findOne({ email })
    .select('_id fullname roles +password isActive')
    .exec()
}

const isPasswordMatch = async (password, passwordDB) =>
  await User.comparePassword(password, passwordDB)

const createDocument = async (document) => {
  // const { fullname, email, password } = document
  // const ids = await rolesIds('paciente')
  // const createdDocument = await User.create({
  //   fullname,
  //   email,
  //   password,
  //   roles: ids,
  //   isActive: true,
  // })
  // const token = jwt.sign(
  //   { id: createDocument._id },
  //   process.env.ACCESS_TOKEN_SECRET,
  //   {
  //     expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
  //   },
  // )
}

module.exports = { getDocumentByEmail, isPasswordMatch, createDocument }
