import { useEffect, useState } from "react";
import API from "../services/api";

function Subscription() {

  const [subscription, setSubscription] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {

    API.get("/subscription", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => setSubscription(res.data))
      .catch((err) => console.log(err));

  }, []);

  return (
    <div className="container">

      <div className="card">

        <h1>My Subscription</h1>

        {subscription ? (
          <>
            <h2>{subscription.plan.name}</h2>
            <h3>₹ {subscription.plan.price}</h3>
            <p>{subscription.plan.duration} Days</p>
            <p>Status: {subscription.status}</p>
          </>
        ) : (
          <p>No Active Subscription</p>
        )}

      </div>

    </div>
  );
}

export default Subscription;