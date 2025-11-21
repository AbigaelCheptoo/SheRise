// src/pages/Landing.jsx
import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const Landing = () => {
  return (
    <Layout>
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold mb-6">Welcome to SheRise</h1>
        <p className="text-gray-700 mb-8 text-lg">
          Empowering women with resources, learning, and opportunities.
        </p>
        <div className="space-x-4">
          <Link to="/register" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">Get Started</Link>
          <Link to="/resources" className="bg-white border border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition">View Resources</Link>
        </div>
      </div>
    </Layout>
  );
};

export default Landing;
