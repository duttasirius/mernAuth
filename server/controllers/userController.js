import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
  try {
    // req.userId comes from userAuth middleware, so use the same property name that was assigned at userAuth.js
    const userId = req.userId;

    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "NO USER FOUND",
      });
    }

    return res.json({
      success: true,
      userData: {
        name: user.name,
        isAccountVerified: user.isAccountVerified,
      },
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};
