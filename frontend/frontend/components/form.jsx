"use client";

export default function Form({ formData, setFormData, handleSubmit, loading }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">

      <h1 className="text-3xl font-bold mb-6 text-center">
        AI Digital Employee
      </h1>

      <div className="space-y-4">

        <input
          className="w-full border p-3 rounded-lg text-black"
          placeholder="Business Name"
          value={formData.business_name}
          onChange={(e) =>
            setFormData({
              ...formData,
              business_name: e.target.value,
            })
          }
        />

        <input
         className="w-full border p-3 rounded-lg text-black"
          placeholder="Business Type"
          value={formData.business_type}
          onChange={(e) =>
            setFormData({
              ...formData,
              business_type: e.target.value,
            })
          }
        />

        <select
          className="w-full border p-3 rounded-lg text-black"
          value={formData.platform}
          onChange={(e) =>
            setFormData({
              ...formData,
              platform: e.target.value,
            })
          }
        >
          <option>Instagram</option>
          <option>LinkedIn</option>
          <option>Facebook</option>
          <option>X</option>
        </select>

        <input
         className="w-full border p-3 rounded-lg text-black"
          placeholder="Target Audience"
          value={formData.target_audience}
          onChange={(e) =>
            setFormData({
              ...formData,
              target_audience: e.target.value,
            })
          }
        />

        <input
         className="w-full border p-3 rounded-lg text-black"
          placeholder="Topic"
          value={formData.topic}
          onChange={(e) =>
            setFormData({
              ...formData,
              topic: e.target.value,
            })
          }
        />

        <select
          className="w-full border p-3 rounded-lg text-black"
          value={formData.tone}
          onChange={(e) =>
            setFormData({
              ...formData,
              tone: e.target.value,
            })
          }
        >
          <option>Professional</option>
          <option>Friendly</option>
          <option>Funny</option>
          <option>Luxury</option>
        </select>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-black text-white w-full py-3 rounded-lg hover:bg-gray-800 transition"
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>

      </div>

    </div>
  );
}