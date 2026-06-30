"use client";

import { useState } from "react";
import axios from "axios";

import Form from "../components/Form";
import Result from "../components/Result";

export default function Home() {
  const [formData, setFormData] = useState({
    business_name: "",
    business_type: "",
    platform: "Instagram",
    target_audience: "",
    topic: "",
    tone: "Professional",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate",
        formData
      );

      setResult(response.data.data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate content.");
    }

    setLoading(false);
  };

  return (
   <main className="min-h-screen bg-gray-100 text-black p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <Form
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          loading={loading}
        />

        {result && <Result result={result} />}
      </div>
    </main>
  );
}