import { UserRepository } from "../repositories/User.Repository";
import { CreateUserUseCase } from "../../application/use-cases/CreateUser.UseCase";
import { FindAllUsersUseCase } from "../../application/use-cases/FindAllUsers.UseCase";
import { FindUserByIdUseCase } from "../../application/use-cases/FindUserById.UseCase";
import { FindUserByEmailUseCase } from "../../application/use-cases/FindUserByEmail.UseCase";
import { UpdateUserUseCase } from "../../application/use-cases/UpdateUser.UseCase";
import { DeleteUserUseCase } from "../../application/use-cases/DeleteUser.UseCase";
import { UserController } from "../../presentation/controllers/User.Controller";

const userRepository = new UserRepository();

const createUserUseCase = new CreateUserUseCase(userRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(userRepository);
const findUserByIdUseCase = new FindUserByIdUseCase(userRepository);
const findUserByEmailUseCase = new FindUserByEmailUseCase(userRepository);
const updateUserUseCase = new UpdateUserUseCase(userRepository);
const deleteUserUseCase = new DeleteUserUseCase(userRepository);

export const userController = new UserController(
  createUserUseCase,
  findAllUsersUseCase,
  findUserByIdUseCase,
  findUserByEmailUseCase,
  updateUserUseCase,
  deleteUserUseCase,
);
