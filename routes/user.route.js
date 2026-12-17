import express from "express";
import { signUp, login, getAllUsers,getUserById,updateUser,deleteUser} from "../controllers/user.controller.js";
import { userSchema,idParamSchema,loginSchema,userUpdateSchema} from "../validations/user.validation.js";
import validate from "../middlewares/validate.middleware.js";
import {checkAuth,checkAdmin,checkSelfOrAdmin} from "../middlewares/auth.middleware.js";
const router = express.Router();
router.get("/", checkAuth,checkAdmin, getAllUsers);
router.get("/:id", checkAuth,checkSelfOrAdmin,  validate(idParamSchema, "params"), getUserById);
router.post("/", validate(userSchema,"body"), signUp); 
router.post("/login", validate(loginSchema, "body"), login);
router.put("/:id", checkAuth,checkSelfOrAdmin, validate(userUpdateSchema, "body"), updateUser);
router.delete("/:id", checkAuth,checkSelfOrAdmin, validate(idParamSchema, "params"), deleteUser);
export default router;
      