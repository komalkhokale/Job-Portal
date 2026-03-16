import React from "react";
import { useSelector } from "react-redux";
import Navbar from "./shared/Navbar";
import FilderCard from "./FilderCard";
import Job from "./Job";
import { useState, useEffect } from "react";

function Jobs() {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);

  useEffect(() => {
    if (searchedQuery) {
      const filterdJobs = allJobs.filter((job) => {
        const title = job.title?.toLowerCase() || "";
        const description = job.description?.toLowerCase() || "";
        const location = job.location?.toLowerCase() || "";
        const salary = String(job.salary || "").toLowerCase(); // ✅ number → string

        return (
          title.includes(searchedQuery.toLowerCase()) ||
          description.includes(searchedQuery.toLowerCase()) ||
          location.includes(searchedQuery.toLowerCase()) ||
          salary.includes(searchedQuery.toLowerCase())
        );
      });
      setFilterJobs(filterdJobs);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto mt-5 px-4">
        <div className="flex gap-5">
          {/* Filter Sidebar */}
          <div className="w-[20%]">
            <FilderCard />
          </div>

          {/* Jobs List */}
          {filterJobs.length <= 0 ? (
            <div className="flex-1 h-[90vh] flex items-center justify-center">
              <span className="text-gray-500 text-lg font-medium">
                Job Not Found
              </span>
            </div>
          ) : (
            <div className="flex-1 h-[90vh] overflow-y-auto pb-5">
              <div className="grid grid-cols-3 gap-4">
                {filterJobs.map((job) => (
                  <div key={job._id}>
                    <Job job={job} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Jobs;
