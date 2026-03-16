import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Contact, Mail, Pen } from "lucide-react";
import ApplicationTable from "./ApplicationTable";
import { useSelector } from "react-redux";
import { Button } from "./ui/button";
import { UpdateProfileDialog } from "./UpdateProfileDialog";
// import { useNavigate } from 'react-router-dom';
import { Label } from "./ui/label";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { authUser } = useSelector((store) => store.auth);
  
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto bg-white border border-gray-400 rounded-2xl my-5 p-8">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24">
              <AvatarImage
                src={authUser?.profile?.profilePhoto}
                alt="profile"
              />
            </Avatar>
            <div>
              <h1 className="font-medium text-xl">{authUser?.fullname}</h1>
              <p>
                {authUser?.profile?.bio
                  ? authUser?.profile?.bio
                  : "Add your bio here"}
              </p>
            </div>
          </div>
          <Button
            onClick={() => setOpen(true)}
            className="text-right"
            variant="outline"
          >
            <Pen />
          </Button>
        </div>

        <div className="my-5">
          <div className="flex items-center gap-3 my-2">
            <Mail className="h-4 w-4" />
            <span>{authUser?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact className="h-4 w-4" />
            <span>{authUser?.phoneNumber}</span>
          </div>
        </div>

        <div className="my-5">
          <h1 className="my-2 font-bold">Skills</h1>
          <div className="flex items-center gap-1">
            {authUser?.profile?.skills?.length ? (
              authUser.profile.skills.map((skill, index) => (
                <Badge className="py-2 px-3 rounded-[4px]" key={index}>
                  {skill}
                </Badge>
              ))
            ) : (
              <span>NA</span>
            )}
          </div>
        </div>

        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label className="text-md font-bold">Resume</Label>
          {authUser?.profile?.resume ? (
            <a
              href={authUser.profile.resume}
              download={authUser.profile.resumeOriginalName} // browser download
              className="w-full text-blue-500 hover:underline cursor-pointer"
              target="_blank"
              rel="noopener noreferrer"
            >
              {authUser.profile.resumeOriginalName}
            </a>
          ) : (
            <span>NA</span>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl">
        <h1 className="text-xl font-bold p-5">Applied Jobs</h1>
        <ApplicationTable />
      </div>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
