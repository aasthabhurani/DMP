const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  firstName:      { type: String, required: true },
  lastName:       { type: String, required: true },
  email:          { type: String, required: true, unique: true },
  password:       { type: String, required: true },
  phone:          { type: String },
  role:           { type: String, enum: ["student", "counsellor", "admin"], required: true },
  country:        { type: String },
  course:         { type: String },
  targetCountry:  { type: String },
  specialization: { type: String },
  status:         { type: String, enum: ["active", "inactive"], default: "active" },
  counsellorId:   { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  resetOTP:       { type: String },
  resetOTPExpire: { type: Date },
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model("User", userSchema);
