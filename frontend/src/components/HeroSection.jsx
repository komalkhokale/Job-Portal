import {useState} from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  }

  return (
    <div className="text-center">
      <div className="flex flex-col gap-5 my-10">
        <span className="px-4 mx-auto py-2 rounded-md bg-gray-100 text-[#F83002] font-medium">
          No. 1 Job Hunt Website
        </span>
        <h1 className="font-bold text-5xl">
          Search, Apply & <br /> Get Your{" "}
          <span className="text-[#6A38C2]">Dream Jobs</span>
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi
          error illo pariatur tenetur delectus distinctio.
        </p>
        <div className="flex w-[40%] h-13 shadow-lg rounded-md border border-gray-200 pl-3 mx-auto gap-4">
          <input
            type="text"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find Your Dream Jobs..."
            className="outline-none border-none w-full"
          />
          <Button
          onClick={searchJobHandler}
          className="bg-[#6A38C2] h-13 w-13 rounded-none rounded-r-md">
            <Search className="h-5 w-5"/>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
