import { UserModel } from "../../DB/model/index.js";

export const signup = async (inputs) => {
  const { email, fullName, password } = inputs;

  const checkDuplicatedAccount = await UserModel.findOne({ email });
  if (checkDuplicatedAccount) {
    throw new Error("Email exists", { cause: { status: 409 } });
  }
  const user = await UserModel.insertOne({ email, fullName, password });
  return user;
};

export const login = async (inputs) => {
  const { email, password } = inputs;

  const user = await UserModel.findOne({ email, password });
  if (!user) {
    throw new Error("Invalid login data", { cause: { status: 404 } });
  }
  return user;
};
