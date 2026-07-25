import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
  const [plans, setPlans] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "",
    features: "",
  });

  const token = localStorage.getItem("token");

  // Load all plans
  const fetchPlans = async () => {
    try {
      const res = await API.get("/plans");
      setPlans(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Create Plan
  const createPlan = async () => {
    try {
      await API.post(
        "/plans",
        {
          name: form.name,
          price: Number(form.price),
          duration: Number(form.duration),
          features: form.features.split(","),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Plan Created Successfully!");

      setForm({
        name: "",
        price: "",
        duration: "",
        features: "",
      });

      fetchPlans();
    } catch (err) {
      console.log(err);
      alert("Failed to create plan");
    }
  };

  // Delete Plan
  const deletePlan = async (id) => {
    try {
      await API.delete(`/plans/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchPlans();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">

      <h1>💳 SaaS Billing Portal</h1>
      <h3>Welcome, Admin 👋</h3>

      <div className="card">

        <h2>Create New Plan</h2>

        <input
          name="name"
          placeholder="Plan Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <input
          name="duration"
          placeholder="Duration (Days)"
          value={form.duration}
          onChange={handleChange}
        />

        <input
          name="features"
          placeholder="Feature1,Feature2"
          value={form.features}
          onChange={handleChange}
        />

        <button onClick={createPlan}>
          Create Plan
        </button>

      </div>

      <h2 style={{ marginTop: "30px" }}>
        Available Plans
      </h2>

      {plans.map((plan) => (

        <div className="card" key={plan._id}>

          <h3>{plan.name}</h3>

          <p>₹ {plan.price}</p>

          <p>{plan.duration} Days</p>

          <button onClick={() => deletePlan(plan._id)}>
            Delete
          </button>

        </div>

      ))}
    <br />

<button onClick={logout}>
  Logout
</button>
    </div>
  );
}

export default AdminDashboard;