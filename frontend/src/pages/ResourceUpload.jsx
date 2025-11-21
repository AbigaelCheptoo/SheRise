// src/pages/ResourceUpload.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addResource } from "../features/resource/resourceSlice";

const ResourceUpload = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth); // assume user is logged in

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "article",
    url: "",
    tags: "",
  });

  const { title, description, type, url, tags } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!user) return alert("You must be logged in to upload a resource.");
    
    const data = {
      title,
      description,
      type,
      url,
      tags: tags.split(",").map((tag) => tag.trim()),
    };

    dispatch(addResource({ resourceData: data, token: user.token }));

    setFormData({
      title: "",
      description: "",
      type: "article",
      url: "",
      tags: "",
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Upload New Resource</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          value={title}
          onChange={onChange}
          placeholder="Title"
          required
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <textarea
          name="description"
          value={description}
          onChange={onChange}
          placeholder="Description"
          required
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        ></textarea>
        <input
          type="text"
          name="url"
          value={url}
          onChange={onChange}
          placeholder="Resource URL"
          required
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="text"
          name="tags"
          value={tags}
          onChange={onChange}
          placeholder="Tags (comma separated)"
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <select
          name="type"
          value={type}
          onChange={onChange}
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="article">Article</option>
          <option value="pdf">PDF</option>
          <option value="video">Video</option>
          <option value="link">Link</option>
        </select>
        <button
          type="submit"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Upload
        </button>
      </form>
    </div>
  );
};

export default ResourceUpload;
