import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

function AppliedJobTable() {
  const { allAppliedJobs } = useSelector((store) => store.job);

  // helper function to get badge color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 bg-white rounded-sm">
      <Table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <TableCaption className="caption-top text-lg font-semibold text-gray-700 mb-4">
          A list of your applied jobs
        </TableCaption>

        <TableHeader className="bg-gray-100">
          <TableRow>
            <TableHead className="px-4 py-3 text-gray-700">Date</TableHead>
            <TableHead className="px-4 py-3 text-gray-700">Job Role</TableHead>
            <TableHead className="px-4 py-3 text-gray-700">Company</TableHead>
            <TableHead className="px-4 py-3 text-gray-700 text-right">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {allAppliedJobs.length <= 0 ? (
            <span>You haven't applied any job yet.</span>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow
                key={appliedJob?._id}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <TableCell className="px-4 py-3">
                  {appliedJob.createdAt.split("T")[0]}
                </TableCell>
                <TableCell className="px-4 py-3 font-medium">
                  {appliedJob?.job?.title}
                </TableCell>
                <TableCell className="px-4 py-3">
                  {appliedJob?.job?.company?.name}
                </TableCell>
                <TableCell className="px-4 py-3 text-right">
                  <Badge
                    className={`${getStatusColor(
                      appliedJob?.status
                    )} px-3 py-1 rounded-[3px]`}
                  >
                    {appliedJob?.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default AppliedJobTable;
