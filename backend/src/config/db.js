const { default: mongoose } = require("mongoose");
const mongoosh = require("mongoose");
exports.connectDb = async () => {
  await mongoose.connect(process.env.MongoDbUrl);
  console.log("database is connected sucessfully-----------------> 3");
};
