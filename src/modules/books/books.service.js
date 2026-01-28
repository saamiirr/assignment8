import { BookModel } from "../../DB/model/book.model.js";

export const insertBook = async (inputs) => {
  const result = await BookModel.insertOne(inputs);

  return result;
};

export const insertManyBooks = async (inputs) => {
  const result = await BookModel.insertMany(inputs);

  return result;
};

export const updateBook = async ({ year }) => {
  const result = await BookModel.updateOne(
    { title: "Future" },
    { $set: { year } },
  );

  return result;
};

export const getBookByTitle = async ({ title }) => {
  const result = await BookModel.findOne({ title });

  return result;
};

export const getOldBooks = async ({ from, to }) => {
  console.log(from, to);
  const result = await BookModel.find({
    year: { $gte: Number(from), $lte: Number(to) },
  }).toArray();

  return result;
};

export const getScience = async ({ genre }) => {
  const result = await BookModel.find({ genres: { $in: [genre] } }).toArray();

  return result;
};

export const skipLimit = async () => {
  const result = await BookModel.find()
    .skip(2)
    .limit(3)
    .sort({ year: -1 })
    .toArray();

  return result;
};

export const yearInt = async () => {
  const result = await BookModel.find({ year: { $type: 16 } }).toArray();

  return result;
};

export const exclude = async () => {
  const result = await BookModel.find({
    genres: { $nin: ["Science Fiction", "Horror"] },
  }).toArray();

  return result;
};

export const deleteBefore = async ({ year }) => {
  const result = await BookModel.deleteMany({ year: { $lt: Number(year) } });

  return result;
};

export const afterAndSort = async () => {
  const result = await BookModel.aggregate([
    {
      $match: {
        year: { $gt: 2000 },
      },
    },
    {
      $sort: {
        year: -1,
      },
    },
  ]).toArray();

  return result;
};

export const after = async () => {
  const result = await BookModel.aggregate([
    {
      $match: {
        year: { $gt: 2000 },
      },
    },
    {
      $project: {
        title: 1,
        author: 1,
        year: 1,
        _id: 0,
      },
    },
  ]).toArray();

  return result;
};

export const separate = async () => {
  const result = await BookModel.aggregate([
    {
      $unwind: {
        path: "$genres",
        includeArrayIndex: "tagIndex",
        preserveNullAndEmptyArrays: true,
      },
    },
  ]).toArray();

  return result;
};
