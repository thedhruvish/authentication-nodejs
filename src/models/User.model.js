import { model, Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
  email: String,
  password: String,
});

// preHook
userSchema.pre("save", async function (next) {
  // check password modified
  if (!this.isModified("password")) return next();
  // bcrypt to hash password , 10 round solt
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// method to check passowrd is valid or not
userSchema.methods.isValidPassword = async function (userPassowrd) {
  return await bcrypt.compare(password, this.password);
};

const User = model("user", userSchema);

export default User;
