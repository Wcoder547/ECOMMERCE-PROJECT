import { User } from "../models/user.model.js";
import ErrorHandler from "../utils/utility-class.js";
import { TryCatch } from "./error.middlware.js";
import { firebaseAuth } from "../config/firebase.js";

export const AdminOnly = TryCatch(async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return next(new ErrorHandler("Please login first", 401));
  }

  const token = authorization.slice(7);
  let uid: string;

  try {
    const decodedToken = await firebaseAuth.verifyIdToken(token, true);
    uid = decodedToken.uid;
  } catch {
    return next(new ErrorHandler("Invalid or expired token", 401));
  }

  const user = await User.findById(uid);

  if (!user) {
    return next(new ErrorHandler("User not found", 401));
  }

  if (user.role !== "admin") {
    return next(new ErrorHandler("Admin access required", 403));
  }

  next();
});