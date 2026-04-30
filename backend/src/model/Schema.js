const { Schema, model } = require("mongoose");
let cntschema = new Schema(
  {
    fname: {
      type: String,
      require: true,
    },
    lname: {
      type: String,
      require: true,
    },
    loc: {
      type: String,
      require: true,
      enum: ["mobileNumber", "sim", "email"],
    },
    number: {
      type: Number,
      require: true,
    },
  },
  {
    strict: false,
    versionKey: false,
    timestamps: false,
  },
);
console.log("schema is validate sucessfully-------------------->1");

module.exports = model("contact", cntschema);
