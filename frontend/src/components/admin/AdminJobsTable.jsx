import React from "react";
// import { Table } from "../ui/table";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table.jsx";
import { Badge } from "../ui/badge";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminJobsTable() {
  const { allAdminJobs, searchJobByText } = useSelector((store) => store.job);

  const [filterJobs, setFilterJobs] = useState(allAdminJobs);
  const navigate = useNavigate();

  useEffect(() => {
    const filteredCompany =
      allAdminJobs.length >= 0 &&
      allAdminJobs.filter((job) => {
        if (!searchJobByText) {
          return true;
        }
        return (
          job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
          job.company?.name
            .toLowerCase()
            .includes(searchJobByText.toLowerCase())
        );
      });
    setFilterJobs(filteredCompany);
  }, [allAdminJobs, searchJobByText]);
  return (
    <div className="p-6 bg-white rounded-sm">
      <Table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <TableCaption className="caption-top text-lg font-semibold text-gray-700 mb-4">
          A list of recent Posted Jobs
        </TableCaption>

        <TableHeader className="bg-gray-100">
          <TableRow>
            <TableHead className="px-4 py-3 text-gray-700">
              Company Name
            </TableHead>
            <TableHead className="px-4 py-3 text-gray-700">Role</TableHead>
            <TableHead className="px-4 py-3 text-gray-700">Date</TableHead>
            <TableHead className="px-4 py-3 text-gray-700 text-right">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filterJobs?.map((job) => (
            <tr>
              <TableCell>{job?.company?.name}</TableCell>
              <TableCell>{job?.title}</TableCell>

              <TableCell>{job?.createdAt.split("T")[0]}</TableCell>

              <TableCell className="text-right cursor-pointer">
                <Popover>
                  <PopoverTrigger className="cursor-pointer">
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent className="w-32 cursor-pointer flex flex-col gap-2">
                    <div
                      onClick={() => navigate(`/admin/companies/${job._id}`)}
                      className="cursor-pointer flex items-center gap-2 w-fit"
                    >
                      <Edit2 className="w-4 cursor-pointer" />
                      <span>Edit</span>
                    </div>
                    <div
                      onClick={() =>
                        navigate(`/admin/jobs/${job._id}/applicants`)
                      }
                      className="cursor-pointer flex items-center gap-2 w-fit"
                    >
                      <Eye className="w-4 cursor-pointer" />
                      <span>Applicants</span>
                    </div>
                  </PopoverContent>
                </Popover>
              </TableCell>
            </tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default AdminJobsTable;
