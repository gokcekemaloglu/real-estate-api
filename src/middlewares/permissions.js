"use strict";

/* ------------------------------------------------- */
/*                  REAL ESTATE API                  */
/* ------------------------------------------------- */
// Middleware: permissions

const CustomError = require("../errors/customErrors");

// Builds a permission middleware from a single rule
const allow = (isAllowed, message) => (req, res, next) => {
  // 401: we don't know who you are
  if (!req.user) throw new CustomError("You must login", 401);
  // 403: we know you, but you are not allowed
  if (!isAllowed(req)) throw new CustomError(message, 403);
  next();
};

// Is the id in the URL the logged-in user's own id?
const isOwner = (req) => req.user.id === req.params.id;

module.exports = {
  isLogin: allow(() => true),
  isAdmin: allow(
    (req) => req.user.isAdmin,
    "Only admins can access this resource",
  ),
  isSelf: allow(isOwner, "You can only manage your own account"),
  isSelfOrAdmin: allow(
    (req) => req.user.isAdmin || isOwner(req),
    "You can only access your own account",
  ),
};
