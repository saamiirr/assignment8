import { ObjectId } from "mongodb";
import { UserModel } from "../../DB/model/index.js";
export const allUsers = async (id) => {
  const count = await UserModel.countDocuments();
  const users = await UserModel.find(
    {},
    { projection: { email: 1, fullName: 1 } },
  )
    .skip(1)
    .toArray();

  return { users, count };
};

export const profile = async (id) => {
  const user = await UserModel.findOne({
    _id: ObjectId.createFromHexString(id),
  });

  if (!user) {
    throw new Error("Invalid account id ", { cause: { status: 404 } });
  }
  return user;
};

export const updateProfile = async (id, { DOB, gender }) => {
  const user = await UserModel.updateOne(
    {
      _id: ObjectId.createFromHexString(id),
    },
    { $set: { DOB, gender } },
  );

  if (!user.matchedCount) {
    throw new Error("Invalid account id ", { cause: { status: 404 } });
  }
  return user;
};

export const deleteProfile = async (id) => {
  const user = await UserModel.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });

  if (!user.deletedCount) {
    throw new Error("Invalid account id ", { cause: { status: 404 } });
  }
  return user;
};
