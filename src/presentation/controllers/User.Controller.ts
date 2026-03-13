import { Request, Response } from "express";
import { CreateUserUseCase } from "../../application/use-cases/CreateUser.UseCase";
import { FindAllUsersUseCase } from "../../application/use-cases/FindAllUsers.UseCase";
import { FindUserByIdUseCase } from "../../application/use-cases/FindUserById.UseCase";
import { FindUserByEmailUseCase } from "../../application/use-cases/FindUserByEmail.UseCase";
import { UpdateUserUseCase } from "../../application/use-cases/UpdateUser.UseCase";
import { DeleteUserUseCase } from "../../application/use-cases/DeleteUser.UseCase";

export class UserController {
  constructor(
    private createUserUseCase: CreateUserUseCase,
    private findAllUsersUseCase: FindAllUsersUseCase,
    private findUserByIdUseCase: FindUserByIdUseCase,
    private findUserByEmailUseCase: FindUserByEmailUseCase,
    private updateUserUseCase: UpdateUserUseCase,
    private deleteUserUseCase: DeleteUserUseCase,
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await this.createUserUseCase.execute(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      const status = message.includes("already exists") ? 409 : 500;
      res.status(status).json({ success: false, message });
    }
  };

  findAll = async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.findAllUsersUseCase.execute();
      res.status(200).json({ success: true, data: users });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      res.status(500).json({ success: false, message });
    }
  };

  findById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"] as string;
      const user = await this.findUserByIdUseCase.execute(id);
      res.status(200).json({ success: true, data: user });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      const status = message.includes("not found") ? 404 : 500;
      res.status(status).json({ success: false, message });
    }
  };

  findByEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const email = req.query["email"] as string | undefined;
      if (!email) {
        res.status(400).json({ success: false, message: "Email query parameter is required" });
        return;
      }
      const user = await this.findUserByEmailUseCase.execute(email);
      res.status(200).json({ success: true, data: user });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      const status = message.includes("not found") ? 404 : 500;
      res.status(status).json({ success: false, message });
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"] as string;
      const user = await this.updateUserUseCase.execute(id, req.body);
      res.status(200).json({ success: true, data: user });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      const status = message.includes("not found") ? 404 : 500;
      res.status(status).json({ success: false, message });
    }
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"] as string;
      await this.deleteUserUseCase.execute(id);
      res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error";
      const status = message.includes("not found") ? 404 : 500;
      res.status(status).json({ success: false, message });
    }
  };
}
