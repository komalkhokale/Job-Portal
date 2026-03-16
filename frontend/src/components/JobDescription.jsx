import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

function JobDescription() {
  const { user } = useSelector((store) => store.auth);
  const params = useParams();
  const dispatch = useDispatch();

  const { singleJobById } = useSelector(store => store.job);

  const [job, setJob] = useState(null);
  const [isApplied, setIsApplied] = useState(false);

  // ✅ Correct Apply Job Handler (POST request)
  const applyJobHandler = async () => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get(`http://localhost:8000/api/v1/application/apply/${params.id}`);
      if (res.data.success) {
        setIsApplied(true); // Update the local state
        const updatedJob = { ...singleJobById, applications: [...singleJobById.applications, { applicant: authUser._id }] };
        dispatch(setSingleJobById(updatedJob)); // Update the Redux state
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  // ✅ Correct Fetch Job by Id
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get(
          `http://localhost:8000/api/v1/job/get/${params.id}`,
          { withCredentials: true }
        );
        if (res.data.success) {
          setJob(res.data.job);

          setIsApplied(
            user?._id
              ? res.data.job.applications.some(
                  (application) => application.applicant === user._id
                )
              : false
          );
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [params.id, user?._id]);

  if (!job) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto my-20 border border-gray-300 p-10 rounded-lg">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-bold text-xl">{job?.title}</h1>
          <div className="gap-2 flex items-center mt-4">
            <Badge className="text-blue-700 font-bold rounded-[3px]" variant="ghost">
              {job?.position} Position
            </Badge>
            <Badge className="text-[#F83002] font-bold rounded-[3px]" variant="ghost">
              {job?.jobType}
            </Badge>
            <Badge className="text-[#7209b7] font-bold rounded-[3px]" variant="ghost">
              {job?.salary} LPA
            </Badge>
          </div>
        </div>

        <Button
          onClick={isApplied ? null : applyJobHandler}
          disabled={isApplied}
          className={`rounded-lg ${
            isApplied
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-[#7209b7] hover:bg-[#5f32ad]"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>

      <h1 className="border-b-2 border-b-gray-300 font-medium py-8">
        Job Description
      </h1>
      <div className="my-10">
        <h1 className="font-bold my-1">
          Role:
          <span className="p-4 font-normal text-gray-800">{job?.title}</span>
        </h1>
        <h1 className="font-bold my-1">
          Location:
          <span className="p-4 font-normal text-gray-800">{job?.location}</span>
        </h1>
        <h1 className="font-bold my-1">
          Description:
          <span className="p-4 font-normal text-gray-800">{job?.description}</span>
        </h1>
        <h1 className="font-bold my-1">
          Experience:
          <span className="p-4 font-normal text-gray-800">{job?.experience} years</span>
        </h1>
        <h1 className="font-bold my-1">
          Salary:
          <span className="p-4 font-normal text-gray-800">{job?.salary} LPA</span>
        </h1>
        <h1 className="font-bold my-1">
          Total Applicants:
          <span className="p-4 font-normal text-gray-800">
            {job?.applications?.length}
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Posted Date:
          <span className="p-4 font-normal text-gray-800">
            {job?.createdAt?.split("T")[0]}
          </span>
        </h1>
      </div>
    </div>
  );
}

export default JobDescription;
