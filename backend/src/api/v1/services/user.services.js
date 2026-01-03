const User = require('../models/User')
const fs = require('node:fs')
const rolesIds = require('../helper/rolesIds')

const getDocuments = async () => await User.find().lean()

const getDocumentById = async (id) => await User.findById(id).lean()

const createDocument = async (document) => {
  const { fullname, email, password, roles, isActive } = document
  const ids = await rolesIds(roles)
  return await User.create({ fullname, email, password, roles: ids, isActive })
}

const updateDocument = async (id, document) => {
  const { fullname, email, roles, isActive } = document
  const ids = await rolesIds(roles)
  return await User.findByIdAndUpdate(
    id,
    { fullname, email, roles: ids, isActive },
    { new: true, runValidators: true },
  )
}

const deleteDocument = async (id) =>
  await User.findByIdAndDelete(id, { new: true })

const uploadProfile = async (id, file) => {
  fs.renameSync(file.path, `./uploads/images/${file.originalname}`)
  return await User.findByIdAndUpdate(
    { _id: id },
    { profile: file.originalname },
    { new: true, runValidators: true },
  )
}

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
  uploadProfile,
}
