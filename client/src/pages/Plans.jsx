import { useEffect, useState } from "react";
import API from "../services/api";

function Plans() {
  const [plans, setPlans] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await API.get("/plans");
      setPlans(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const subscribe = async (planId) => {
    try {
      await API.post(
        "/subscription",
        {
          planId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("🎉 Subscription Successful!");

    } catch (err) {
      console.log(err);
      alert("Subscription Failed");
    }
  };

  return (
    <div className="container">

      <h1>Available Plans</h1>

      {plans.map((plan) => (

        <div className="card" key={plan._id}>

          <h2>{plan.name}</h2>

          <h3>₹ {plan.price}</h3>

          <p>{plan.duration} Days</p>

          <button onClick={() => subscribe(plan._id)}>
            Subscribe
          </button>

        </div>

      ))}

    </div>
  );
}

export default Plans;