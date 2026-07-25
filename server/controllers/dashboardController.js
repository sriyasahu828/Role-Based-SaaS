import User from "../models/User.js";
import Plan from "../models/Plan.js";
import Subscription from "../models/Subscription.js";

export const adminDashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalPlans = await Plan.countDocuments();

        const totalSubscriptions = await Subscription.countDocuments();

        res.json({
            totalUsers,
            totalPlans,
            totalSubscriptions
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};