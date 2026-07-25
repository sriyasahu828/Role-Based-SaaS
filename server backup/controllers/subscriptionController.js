import Subscription from "../models/Subscription.js";
import Plan from "../models/Plan.js";

// Subscribe to a plan
export const subscribe = async (req, res) => {
  try {
    const { planId } = req.body;

    const plan = await Plan.findById(planId);

    if (!plan) {
      return res.status(404).json({
        message: "Plan not found",
      });
    }

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.duration);

    const subscription = await Subscription.create({
      user: req.user.id,
      plan: planId,
      endDate,
    });

    res.status(201).json(subscription);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get current user's subscription
export const getSubscription = async (req, res) => {

  try {

    const subscription = await Subscription.findOne({
      user: req.user.id,
    }).populate("plan");

    res.json(subscription);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};