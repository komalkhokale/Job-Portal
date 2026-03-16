import { application } from "express";
import Application from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(400).json({
        message: "Job id is required",
        success: false,
      });
    }

    // cjeck if the user has already applied for the job

    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: userId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this jobs",
        success: false,
      });
    }

    // check if the jobs exists

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not Found",
        success: false,
      });
    }

    // create a new application

    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });

    job.applications.push(newApplication._id);
    await job.save();

    return res.status(200).json({
      message: "Applied to job successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.id;
    const application = await Application.find({ applicant: userId })
      .sort({
        createAt: -1,
      })
      .populate({
        path: "job",
        options: { sort: { createAt: -1 } },
        populate: {
          path: "company",
          options: { sort: { createAt: -1 } },
        },
      }); //sort({createAt: -1} give job list ascending order
    if (!application) {
      return res.status(404).json({
        message: "No Application Found.",
        success: false,
      });
    }
    return res.status(200).json({
      application,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to show admin how much user applied for jobs
export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id; //job id
    const job = await Job.findById(jobId).populate({
      path: "applications",
      options: { sort: { createAt: -1 } },
      populate: {
        path: "applicant",
        options: { sort: { createAt: -1 } },
      },
    });
    if (!job) {
      return res.status(404).json({
        message: "Job not FOund.",
        success: false,
      });
    }
    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;
    if (!status) {
      return res.status(400).json({
        message: "status is required.",
        success: false,
      });
    }

    // find the application by applicant

    const application = await Application.findOne({ _id: applicationId });
    if (!application) {
      return res.status(400).json({
        message: "Application not FOund.",
        success: false,
      });
    }
    //   update status
    application.status = status.toLowerCase();
    await application.save();

    return res.status(200).json({
      message: "Status updated successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
