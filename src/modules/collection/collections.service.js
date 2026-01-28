import { db } from "../../DB/connection.db.js";
import { AuthorModel } from "../../DB/model/author.model.js";
import { BookModel } from "../../DB/model/book.model.js";

export const createBooks = async () => {
  const collections = await db.listCollections({ name: "books" }).toArray();

  if (collections.length) {
    return "books already exists";
  }
  const result = await db.createCollection("books", {
    validator: {
      $and: [{ title: { $type: "string" } }, { title: { $ne: "" } }],
    },
  });

  return result.collectionName;
};

export const insertAuthor = async (inputs) => {
  const result = await AuthorModel.insertOne({
    name: "Author1",
    nationality: "British",
  });

  return result;
};

export const createCappedLogs = async (inputs) => {
  const result = await db.createCollection("logs", {
    capped: true,
    size: 1024 * 1024,
  });

  return result.collectionName;
};

export const createIndex = async (inputs) => {
  const result = await BookModel.createIndex({ title: 1 });

  return result;
};
