// Put this in front of any route that only logged-in users can use.
// If they are not logged in, send them to the login page.
function requireAuth(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login?message=Please log in first.');
}

module.exports = requireAuth;