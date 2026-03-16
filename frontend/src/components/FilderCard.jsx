import React from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Industry",
    array: [
      "Full Stack Developer",
      "Frontend Developer",
      "Backend Developer",
      "Mobile App Developer",
      "UI/UX Designer",
      "Data Scientist",
      "AI/ML Engineer",
    ],
  },
  {
    filterType: "Salary",
    array: [
      "0 - 40k / month",
      "40k - 80k / month",
      "1 - 3 LPA",
      "4 - 6 LPA",
      "7 - 10 LPA",
      "Above 10 LPA",
    ],
  },
  {
    filterType: "Location",
    array: [
      "Mumbai",
      "Pune",
      "Bangalore",
      "Delhi",
      "Hyderabad",
    ],
  },
];

const FilderCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  return (
    <div className="w-full bg-white p-3 rounded-md border border-gray-100">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />

      <RadioGroup value={selectedValue} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div key={index}>
            <h1 className="font-bold">{data.filterType}</h1>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`;
              return (
                <div
                  key={idx}
                  className="flex items-center space-x-2 my-3 text-gray-900"
                >
                  <RadioGroupItem value={item} id={itemId} />
                  <Label htmlFor={itemId}>{item}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilderCard;
