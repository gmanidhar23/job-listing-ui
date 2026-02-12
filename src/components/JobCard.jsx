import React from "react";

const highlightText = (text, keyword) => {
  if (!keyword) return text;

  const regex = new RegExp(`(${keyword})`, "gi");
  return text.split(regex).map((part, index) =>
    part.toLowerCase() === keyword.toLowerCase()
      ? <mark key={index}>{part}</mark>
      : part
  );
};

const JobCard = ({ job, search }) => {
  return (
    <div className="card">
      <h3>{highlightText(job.title, search)}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
    </div>
  );
};

export default JobCard;
