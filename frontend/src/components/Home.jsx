import React from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCArousel from "./CategoryCArousel";
import LatestJobs from "./LatestJobs ";
import Footer from "./shared/Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  useGetAllJobs();

  const { authUser } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if(authUser?.role === "recruiter"){
      navigate("/admin/companies")
    }
  },[]);

  return (
    <div>
      <Navbar />

      <HeroSection />
      <CategoryCArousel />
      <LatestJobs />
      <Footer />
    </div>
  );
};

export default Home;
