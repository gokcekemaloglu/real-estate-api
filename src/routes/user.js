"use strict"

const router = require("express").Router()

/* ----------------------------------- */
// routes/user
const user = require("../controllers/user")
const {isAdmin, isSelfOrAdmin, isSelf} = require("../middlewares/permissions")

router.route("/")
    .get(isAdmin, user.list)
    .post(isAdmin, user.create)

router.route("/:id/status")
    .patch(isAdmin, user.changeUserStatus)
router.route("/:id/updateMe")
    .patch(isSelf, user.updateMe)
router.route("/:id/changeMyPassword")
    .patch(isSelf, user.changeMyPassword);

router.route("/:id")
    .get(isSelfOrAdmin, user.read)
    .put(isAdmin, user.update)
    .patch(isAdmin, user.update)
    .delete(isSelfOrAdmin, user.delete)
/* ----------------------------------- */

module.exports = router
