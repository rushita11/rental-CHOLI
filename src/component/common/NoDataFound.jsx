import React from "react";
import { SearchX } from "lucide-react";

export const NoDataFound = ({
  title = "No Data Found",
  description = "There are no records available.",
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-5 rounded-full border border-[#ead6cb] bg-[#fff4ec] p-5">
        <SearchX
          size={42}
          className="text-[#97002f]"
        />
      </div>

      <h3 className="text-lg font-bold text-[#97002f]">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
};