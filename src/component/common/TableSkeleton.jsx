import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const TableSkeleton = ({ headerLength, limit }) => {
  return [...Array(limit)].map((_, i) => (
    <tr key={i} className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fffaf7]">
      {[...Array(headerLength.length)].map((_, i) => (
        <td className="p-2" key={i}>
          <Skeleton className="h-[30px]" baseColor="#f3e8df"
            highlightColor="#faf5f1" />
        </td>
      ))}
    </tr>
  ));
};
