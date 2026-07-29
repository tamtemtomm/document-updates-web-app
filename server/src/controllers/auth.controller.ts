import { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { generateTokenAndSetCookie } from "../lib/utils/generateToken";

export const signup = async (req: Request, res: Response) => {
  try {
    // Get data from req body
    const { username, password, nip, email, department } = req.body;
    // console.log("Signup request body: ", req.body);

    // Validate email using regex
    const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid Email Format" });
    }

    // Validate the nip
    if (!nip || nip.length !== 6) {
      return res.status(400).json({
        error: "NIP must be 6 characters long",
      });
    }

    // Check if there is an existing email
    const existingNip = await User.findOne({ nip: nip });
    if (existingNip) {
      return res.status(400).json({ error: "NIP is already taken" });
    }

    // Check if there is ane existing user
    const existingUser = await User.findOne({ username: username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already taken" });
    }

    // Check if there is an existing email
    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({ error: "Email is already taken" });
    }

    // Validate the password
    // Skip no need to validate anything FOR NOW

    // Validate the department
    // Skip no nee to validate the department FOR NOW

    // Hashed the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Make a new User
    const newUser = new User({
      username,
      password: hashedPassword,
      nip,
      email,
      department,
    });

    await newUser.save();

    res.status(201).json({
      _id: newUser._id,
      username: newUser.username,
      nip: newUser.nip,
      email: newUser.email,
      department: newUser.department,
    });

    console.log(`User save succesfully : ${newUser}`);
  } catch (err: any) {
    console.log("Error in signup controller: ", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    // Get Username and Password frrom client
    const { nip, password } = req.body;

    // Check if the nip exist
    const user = await User.findOne({ nip });

    // Check if password is valid
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user?.password || "",
    );

    // Return if there is no user or the password is invalid
    if (!user || !isPasswordCorrect) {
      return res.status(400).json({ error: "Invalid NIP or password" });
    }

    // Set the cookie
    generateTokenAndSetCookie(user._id, res);

    res.status(201).json({
      _id: user._id,
      username: user.username,
      nip: user.nip,
      email: user.email,
      department: user.department,
    });

    console.log("Login succesfull");
  } catch (err: any) {
    console.log("Error in login controller: ", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 });

    res.status(200).json({ message: "Logout successfully" });
  } catch (err: any) {
    console.log("Error in signup controller: ", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.status(200).json(user);
  } catch (error: any) {
    console.log(`Error on getMe controller : ${error.message}`);
    res.status(500).json({ error: "Internal error server" });
  }
};
