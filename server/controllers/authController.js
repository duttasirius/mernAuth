import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
import { text } from "express";
import transporter from "../config/nodemailer.js";
import {
  PASSWORD_RESET_TEMPLATE,
  WELCOME_TEMPLATE,
} from "../config/emailTemplates.js";

// register user
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "MISSING DETAILS",
      });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "USER ALREADY EXISTS",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await new userModel({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "9d",
    });

    res.cookie("token", token);

    // sending welcome mail
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: "WELCOME TO MY WEBSITE",
      // text: `Welcome aboard! 🎉 Your account has been created successfully. Explore features, enjoy the experience, and thank you for joining us today with your email id:${email}.
      html: WELCOME_TEMPLATE.replace("{{name}}", name)
        .replace("{{email}}", user.email)
        .replace("{{websiteUrl}}", process.env.CLIENT_URL),
    };

    await transporter.sendMail(mailOptions);
    console.log("EMAIL SENT");

    // Response
    return res.json({
      success: true,
      message: "REGISTER SUCCESS",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "MISSING DETAILS",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "INVALID EMAIL",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "INVALID PASSWORD",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "9d",
    });

    res.cookie("token", token);

    // Response
    return res.json({
      success: true,
      message: "LOGIN SUCCESS",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");

    return res.json({
      success: true,
      message: "LOGGED OUT",
    });
  } catch (error) {
    console.log(error);
  }
};

// acc verified email
export const sendVerifyOtp = async (req, res) => {
  try {
    // req.userId comes from userAuth middleware, so use the same property name that was assigned at userAuth.js
    const userId = req.userId;

    const user = await userModel.findById(userId);

    if (user.isAccountVerified) {
      return res.json({
        success: false,
        message: "ACCOUNT ALREADY VERIFIED",
      });
    }
    // Generate random 6-digit OTP & and convert number into string
    // 100000 = smallest 6-digit number
    // 900000 = random range added to keep OTP below 999999
    const otp = String(Math.floor(100000 + Math.random() * 900000));

    // save otp to user-model database
    user.verifyOtp = otp;

    // otp expiration time from the time it send
    user.verifyOtpExpiredAt = Date.now() + 12 * 60 * 60 * 1000;

    await user.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "ACCOUNT VERIFICATION OTP",
      text: `YOUR OTP IS ${otp} VERIFY YOUR ACCOUNT WITH THIS OTP`,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: "VERIFICATION OTP SEND TO EMAIL",
    });
  } catch (error) {
    console.log(error);
  }
};

export const verifyEmail = async (req, res) => {
  try {
    // Get userId and OTP sent from frontend request body
    const { otp } = req.body;
    // req.userId comes from userAuth middleware, so use the same property name that was assigned at userAuth.js
    const userId = req.userId;

    // Check if required fields are missing
    if (!userId || !otp) {
      return res.json({
        success: false,
        message: "MISSING DETAILS",
      });
    }

    // Find user in database using userId
    const user = await userModel.findById(userId);

    // Return error if user does not exist
    if (!user) {
      return res.json({
        success: false,
        message: "NO USER FOUND",
      });
    }

    // Check if OTP is empty or does not match user's saved OTP
    if (user.verifyOtp === "" || user.verifyOtp !== otp) {
      return res.json({
        success: false,
        message: "INVALID OTP",
      });
    }

    // Check if OTP expiry time has passed
    if (user.verifyOtpExpiredAt < Date.now()) {
      return res.json({
        success: false,
        message: "OTP EXPIRE",
      });
    }

    // Mark account as verified after successful OTP validation
    user.isAccountVerified = true;

    // Clear OTP after verification for security
    user.verifyOtp = "";

    // Reset OTP expiry time
    user.verifyOtpExpiredAt = 0;

    // Save updated user data in database
    await user.save();

    return res.json({
      success: true,
      message: "ACCOUNT VERIFIED ",
    });
  } catch (error) {
    console.log(error);
  }
};

// It's simply a way to check whether the user is already logged in.
export const isAuthenticated = async (req, res) => {
  try {
    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// password reset otp
export const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({
        success: false,
        message: "EMAIL IS REQUIRED",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "NO USER FOUND",
      });
    }

    // Generate 6-digit OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));

    // Save OTP in database
    user.resetOtp = otp;

    // Set OTP expiry time
    user.resetOtpExpiredAt = Date.now() + 12 * 60 * 60 * 1000;

    await user.save();

    // Email options
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "PASSWORD RESET OTP",
      // text: `YOUR OTP IS ${otp} RESET YOUR PASSWORD WITH THIS OTP`,
      html: PASSWORD_RESET_TEMPLATE.replace("{{otp}}", otp).replace(
        "{{email}}",
        user.email,
      ),
    };

    await transporter.sendMail(mailOptions);

    return res.json({
      success: true,
      message: "PASSWORD RESET OTP SENT TO EMAIL",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// RESET USER PASSWORD
export const resetPassword = async (req, res) => {
  const { email, newPassword, otp } = req.body;

  if (!email || !newPassword || !otp) {
    return res.json({
      success: false,
      message: "EMAIL, OTP, PASSWORD REQUIRED",
    });
  }

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "NO USER FOUND",
      });
    }

    // Check OTP
    if (user.resetOtp === "" || user.resetOtp !== otp) {
      return res.json({
        success: false,
        message: "INVALID OTP",
      });
    }

    // Check OTP expiry
    if (user.resetOtpExpiredAt < Date.now()) {
      return res.json({
        success: false,
        message: "OTP EXPIRED",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashedPassword;

    // Clear OTP
    user.resetOtp = "";
    user.resetOtpExpiredAt = 0;

    await user.save();

    return res.json({
      success: true,
      message: "PASSWORD HAS BEEN RESET SUCCESSFULLY",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};
