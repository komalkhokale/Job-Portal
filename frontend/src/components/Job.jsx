import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

function Job({ job }) {
  const navigate = useNavigate();
  // const jobId ="fdsxfdsx";

  const handleDetails = () => {
    navigate(`/description/${job?._id}`);
  };

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currTime = new Date();
    const timeDiff = currTime - createdAt;

    return Math.floor(timeDiff / (1000 * 24 * 60 * 60));
  };
  return (
    <div className="p-5 rounded-md shadow-lg bg-white border border-gray-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</p>
        <Button variant="outline" className="rounded-sm" size="icon">
          <Bookmark />
        </Button>
      </div>

      <div className="flex items-center gap-2 my-2">
        <Button className="p-6" size="icon" variant="outline">
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-medium text-lg"> {job?.company.name}</h1>
          <p className="text-gray-500 text-sm">India</p>
        </div>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2"> {job?.title}</h1>
        <p className="text-sm gray-600">{job?.description}</p>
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
          {job?.salary} LPA
        </Badge>
      </div>
      <div className="flex items-center gap-4 mt-4">
        <Button
          className="cursor-pointer"
          onClick={handleDetails}
          variant="outline"
        >
          Details
        </Button>
        <Button className="bg-[#7209b7] cursor-pointer">Save For Later</Button>
      </div>
    </div>
  );
}

export default Job;

