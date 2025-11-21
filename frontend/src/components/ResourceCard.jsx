import React from "react";

const ResourceCard = ({ resource }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-xl transition">
      <h3 className="font-bold text-lg">{resource.title}</h3>
      <p className="text-gray-600">{resource.description}</p>
      <a href={resource.url} className="text-purple-600 hover:underline mt-2 inline-block">
        View Resource
      </a>
    </div>
  );
};

export default ResourceCard;
