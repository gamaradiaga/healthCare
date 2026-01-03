const { Router } = require('express')
const authControllers = require('../controllers/auth.controllers')
const loginLimiter = require('../../../middlewares/loginLimiter')

const router = Router()

// router.route('/register').post(authControllers.register)
router.route('/login').post(loginLimiter, authControllers.login)
router.route('/refresh').get(authControllers.refresh)
// router.route('/me').get(authControllers.me)
router.route('/logout').post(authControllers.logout)

module.exports = router
