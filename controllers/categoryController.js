const db = require("../db/queries");

exports.getAllCategories = async (req, res) => {
  try {
    const result = await db.getAll("category");
    console.log(result);
    res.end();
  } catch (err) {
    console.log(err);
  }
};
