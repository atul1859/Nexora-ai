// import express from 'express'
// import { isAuthenticated } from '../middleware/isAuthenticated.js'
// import { changeWebsite, deployWebsite, generateWebsite, getAllWebsite, getBySlug, getWebsiteById } from '../controllers/websiteController.js'


// const router = express.Router();

// router.post('/generate', isAuthenticated, generateWebsite)
// router.post('/update/:id', isAuthenticated, changeWebsite)
// router.get('/getbyid/:id', isAuthenticated, getWebsiteById)
// router.get('/getall', isAuthenticated, getAllWebsite)
// router.get('/deploy/:id', isAuthenticated, deployWebsite)
// router.get('/getbyslug/:slug', isAuthenticated, getBySlug)

// export default router

import express from 'express'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
import { changeWebsite, deployWebsite, generateWebsite, getAllWebsite, getBySlug, getWebsiteById } from '../controllers/websiteController.js'

const router = express.Router()

router.post('/generate', isAuthenticated, generateWebsite)
router.post('/update/:id', isAuthenticated, changeWebsite)
router.get('/getbyid/:id', isAuthenticated, getWebsiteById)
router.get('/getall', isAuthenticated, getAllWebsite)
router.get('/deploy/:id', isAuthenticated, deployWebsite)
router.get('/getbyslug/:slug', getBySlug) // public, so visitors can see live sites

export default router