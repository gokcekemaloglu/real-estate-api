"use strict"

/* ------------------------------------------------- */
/*                  REAL ESTATE API                  */
/* ------------------------------------------------- */

const router = require("express").Router()

/* ----------------------------------- */
// controllers:
const auth = require("../controllers/auth")

/* ----------------------------------- */

const CustomError = require("../errors/customErrors")

// Blocks new accounts until membership is opened
const membershipOnly = (req, res, next) => {
    if (process.env.MEMBERSHIP_ENABLED !== "true") {
        throw new CustomError("Membership is not open yet", 403)
    }
    next()
}

/* ----------------------------------- */
// URL: /auth
router.post("/signup", membershipOnly, auth.signup);
router.post('/login', auth.login);
router.post('/google', membershipOnly, auth.googleAuth);
router.post('/refresh', auth.refresh);
router.get('/logout', auth.logout);

/* ----------------------------------- */
module.exports = router