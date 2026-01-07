import jwt, { decode } from "jsonwebtoken";
const Auth = (req, res, next) => {
  const AuthHeader = req.headers.authorization;
  if (!AuthHeader) return res.status(500).json("no header no data");
  const token = AuthHeader.split(" ")[1];
  try {
    const decode = jwt.verify(token, process.env.secret);
    req.user = decode;
    next();
  } catch (err) {
    res.status(500).json("Error");
  }
};
export default Auth;
