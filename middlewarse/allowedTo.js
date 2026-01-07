const allowedTo = (...roles) => {
  return (req, res, next) => {
    console.log("Roles allowed:", roles); // الأدوار المسموحة
    console.log("User role from req:", req.user?.role); // دور المستخدم الحالي
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: "fail",
        message: "ليس لديك صلاحية للقيام بهذا الإجراء",
      });
    }
    next();
  };
};
export default allowedTo;
