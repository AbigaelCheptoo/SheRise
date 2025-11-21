import React, { useEffect, useState } from "react";
import axios from "axios";

const Resources = () => {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/resources")
      .then(res => setResources(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Resources</h1>

      {resources.length === 0 ? (
        <p>No resources yet.</p>
      ) : (
        <ul className="space-y-4">
          {resources.map(resource => (
            <li key={resource._id} className="p-4 bg-gray-100 rounded">
              <h2 className="text-lg font-semibold">{resource.title}</h2>
              <p>{resource.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Resources;
