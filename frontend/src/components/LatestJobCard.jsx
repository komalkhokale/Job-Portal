import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const LatestJobCard = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-5 rounded-md shadow-lg bg-white border border-zinc-300 cursor-pointer"
    >
      <div>
        <b>
          <h1 className="text-lg">{job?.company?.name}</h1>
        </b>
        <p className="text-sm text-gray-500">India</p>
      </div>
      <div>
        <h1 className="text-bold text-lg my-1">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>

      <div className="gap-2 flex items-center mt-4">
        <Badge
          className="text-blue-700 font-bold rounded-[3px]"
          variant="ghost"
        >
          {job?.position}Position
        </Badge>
        <Badge
          className="text-[#F83002] font-bold rounded-[3px]"
          variant="ghost"
        >
          {job?.jobType}
        </Badge>
        <Badge
          className="text-[#7209b7] font-bold rounded-[3px]"
          variant="ghost"
        >
          {job?.salary}LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCard;
