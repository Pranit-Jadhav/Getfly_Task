import jwt from "jsonwebtoken";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";

import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const register = async (req, res, next) => {
  try {
    // Validate input
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json("Enter Valid Data");
      // next(createError(400, "Enter the correct Data"));
    }

    const { name, email, password, phone, role } = parsed.data;
    // check id email already exists
    const existing = await User.findOne({ where: { email: email } });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    // Hash password
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    // Create user (make sure your model expects an object)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role,
    });

    return res
      .status(201)
      .json({ message: "User saved successfully!", userId: user.id });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid INputs" });
    }
    const { email, password } = parsed.data;

    // check user exists or not
    const user = await User.findOne({ where: { email: email } });
    if (!user) return res.status(404).json("User not Found");
    // next(createError(404,"User not found"));

    // check if password match
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json("Invalid password");
    // next(createError(401,"Invalid password"));
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    // create token
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    //remove password
    const { password: pw, ...safeUserData } = user.dataValues;
    return res.status(200).json({
      access_token: token,
      user: safeUserData,
    });
  } catch (error) {
    next(error);
  }
};
