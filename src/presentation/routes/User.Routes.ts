import { Router } from "express";
import { userController } from "../../infrastructure/di/container";
import { validate } from "../middlewares/validate.middleware";
import { CreateUserSchema, UpdateUserSchema } from "../../shared/schemas/user.schema";

const router = Router();

router.post("/users", validate(CreateUserSchema), userController.create);
router.get("/users", userController.findAll);
router.get("/users/search", userController.findByEmail);
router.get("/users/:id", userController.findById);
router.put("/users/:id", validate(UpdateUserSchema), userController.update);
router.delete("/users/:id", userController.delete);

export default router;
