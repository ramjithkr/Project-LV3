import User from "../../models/user/user.model.js";
import AppError from "../../utils/AppError.js";

export const pendingUsers = async (req, res, next) => {
  try {
    const users = await User.find({ isApproved: false }).select("-password");

    if (!users || users.length === 0) {
      return next(new AppError("No pending users found", 404));
      return res.status(200).json({
        status: "success",
        message: "No pending users found",
        data: [],
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Pending users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.error("Admin pending users error:", error);
    next(error);
  }
};

export const approveUser = async (req, res, next) => {
  try {
    const userId = req.params.id;

    const user = await User.findByIdAndUpdate(
      userId,
      { isApproved: true },
      { new: true },
    ).select("-password");

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    return res.status(200).json({
      status: "success",
      message: "User approved successfully",
      data: user,
    });
  } catch (error) {
    console.error("Admin approval error:", error);
    next(error);
  }
};
