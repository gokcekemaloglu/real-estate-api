"use strict"

const router = require("express").Router()

/* ----------------------------------- */
// routes/favorite
const favorite = require("../controllers/favorite")
const { isLogin } = require("../middlewares/permissions")
router.use(isLogin) // favorites require an account

router.route("/")
    .get(favorite.list)
    .post(favorite.create)

router.route("/toggle")
    .post(favorite.toggle)

router.route("/:id")
    .get(favorite.read)
    .delete(favorite.delete)
/* ----------------------------------- */


module.exports = router
