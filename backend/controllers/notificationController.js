const asyncHandler = require("express-async-handler");
const Notification = require("../models/notificationModel");

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    recipient: req.user._id,
    isRead: false,
  })
    .populate("sender", "name pic")
    .populate("chat")
    .populate({
      path: "message",
      populate: {
        path: "sender",
        select: "name pic",
      },
    })
    .sort({ createdAt: -1 });

  res.json(notifications);
});

module.exports = {
  getNotifications,
};
