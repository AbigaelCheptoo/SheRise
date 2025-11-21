// src/pages/ResourceList.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchResources } from "../features/resource/resourceSlice";
import ResourceCard from "../components/ResourceCard";

const ResourceList = () => {
  const dispatch = useDispatch();
  const { resources, isLoading, isError, message } = useSelector(
    (state) => state.resource
  );

  // 🇰🇪 Default Kenya resources if backend has none
  const kenyaResources = [
    {
      _id: "1",
      title: "AkiraChix – CodeHive Program",
      description:
        "One-year fully sponsored training program preparing young women for tech careers.",
      link: "https://akirachix.com",
    },
    {
      _id: "2",
      title: "Women in Tech Kenya",
      description:
        "A community that empowers women through mentorship, networking, and tech events.",
      link: "https://womenintech.co.ke/",
    },
    {
      _id: "3",
      title: "She Code Africa (Kenya Chapter)",
      description:
        "A supportive community for women in tech offering mentorship and learning groups.",
      link: "https://shecodeafrica.org",
    },
    {
      _id: "4",
      title: "Eneza Education",
      description:
        "Learning resources via mobile for girls and underserved communities across Kenya.",
      link: "https://enezaeducation.com/",
    },
    {
      _id: "5",
      title: "JOYWO – Joyful Women Organization",
      description:
        "Empowers women through table banking, entrepreneurship support, and training.",
      link: "https://joywo.or.ke/",
    },
    {
      _id: "6",
      title: "BuildHer Kenya",
      description:
        "Trains women in construction, manufacturing, and technical trades for better jobs.",
      link: "https://www.buildher.org/",
    },
    {
      _id: "7",
      title: "KEWOPA",
      description:
        "Leadership support and empowerment for Kenyan women in political spaces.",
      link: "https://kewopa.org/",
    },
  ];

  useEffect(() => {
    dispatch(fetchResources());
  }, [dispatch]);

  if (isLoading) return <p className="text-center">Loading resources...</p>;
  if (isError) return <p className="text-center text-red-600">{message}</p>;

  // If backend has no resources, show Kenya default list
  const displayedResources =
    resources.length === 0 ? kenyaResources : resources;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Resources</h1>

      {displayedResources.length === 0 ? (
        <p className="text-center">No resources available.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedResources.map((resource) => (
            <ResourceCard key={resource._id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ResourceList;
