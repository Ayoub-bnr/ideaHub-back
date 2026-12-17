import { fromNodeHeaders } from "better-auth/node";
import auth from "../config/auth.js";

const authenticate = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        status: "error",
        message: "Authentication required",
      });
    }

    req.user = session.user;
    req.session = session.session;

    next();
  } catch (error) {
    next(error);
  }
};

export default authenticate;
