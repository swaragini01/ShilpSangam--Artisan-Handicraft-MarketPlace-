export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      next(new Error("You do not have permission to access this resource"));
      return;
    }

    next();
  };
};
