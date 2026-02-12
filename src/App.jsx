import React, { useState, useMemo } from "react";
import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState(false);

  const filteredJobs = useMemo(() => {
    let filtered = jobs.filter((job) =>
      job.title.toLowerCase().includes(search.toLowerCase())
    );

    if (location) {
      filtered = filtered.filter((job) => job.location === location);
    }

    if (type) {
      filtered = filtered.filter((job) => job.type === type);
    }

    if (sort) {
      filtered = [...filtered].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return filtered;
  }, [search, location, type, sort]);

  return (
    <div className="container">
      <h1>Job Listings</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        type={type}
        setType={setType}
        sort={sort}
        setSort={setSort}
      />

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} search={search} />
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
