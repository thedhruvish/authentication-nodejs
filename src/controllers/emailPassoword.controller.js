import User from "../models/User.model.js";

// register
export const register = async (req, res) => {
  // get the data in the req.body
  const email = "admin@gmail.com";
  const password = "admin@123";

  const user = new User({
    email,
    password,
  });
  await user.save();
  res.status(201).json({ message: "user create" });
};

// login
export const login = async (req, res) => {
  // get the data in the req.body

  const email = "admin@gmail.com";
  const password = "admin@123";

  const user = await User.find({ email });

  const isValidPWD = user.isValidPassword(user.password);

  if (!isValidPWD) {
    return res.status(401).json({ message: "Invalid password " });
  }

  res.status(200).json({
    message: "Login successful",
  });
};
