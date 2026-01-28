import { LogModel } from "../../DB/model/log.model.js";

export const insertLog = async (inputs) => {
  const result = LogModel.insertOne(inputs);
  return result;
};
