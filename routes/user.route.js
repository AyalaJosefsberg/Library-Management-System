import express from "express";
import { registration, login, getAllUsers } from "../controllers/user.controller.js";
import { userSchema,idParamSchema } from "../validations/user.validation.js";
import validateBody from "../middlewares/validateBody.middleware.js";
const router = express.Router();

router.get("/", getAllUsers);
router.get("/:id", validateBody(idParamSchema, "params"), login);
router.post("/", validateBody(userSchema), registration);

export default router;
