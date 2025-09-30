import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function AuthPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    location: "",
    language: "english",
  });
  const [locationEditable, setLocationEditable] = useState(true); // default editable until GPS allowed

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGetLocation = async () => {
  try {
    // Try to get GPS first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          console.log("GPS coords:", pos.coords); // you can log or use if needed
          // Always fetch approximate location via IP
          const res = await fetch("https://ipapi.co/json/");
          const data = await res.json();
          setForm({
            ...form,
            location: `${data.city}, ${data.region}, ${data.country_name}`,
          });
          setLocationEditable(false);
        },
        async () => {
          // GPS denied → fallback to IP
          const res = await fetch("https://ipapi.co/json/");
          const data = await res.json();
          setForm({
            ...form,
            location: `${data.city}, ${data.region}, ${data.country_name}`,
          });
          setLocationEditable(false);
        }
      );
    } else {
      // Geolocation not supported → fallback to IP
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();
      setForm({
        ...form,
        location: `${data.city}, ${data.region}, ${data.country_name}`,
      });
      setLocationEditable(false);
    }
  } catch (err) {
    console.error("Location fetch error:", err);
    setLocationEditable(true); // allow manual input if API fails
  }
};


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-4">Login / Register</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <div className="flex space-x-2">
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                readOnly={!locationEditable}
                placeholder={locationEditable ? "Enter location manually" : ""}
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
              <Button type="button" onClick={handleGetLocation}>
                Enable GPS
              </Button>
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="block text-sm font-medium mb-1">Language</label>
            <select
              name="language"
              value={form.language}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            >
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="bengali">Bengali</option>
            </select>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </form>

        {/* Already logged link */}
        <p className="mt-4 text-center text-sm">
          Already logged in?{" "}
          <Link
            to="/alreadylogged"
            className="text-blue-600 hover:underline font-medium"
          >
            Click here
          </Link>
        </p>
      </div>
    </div>
  );
}
