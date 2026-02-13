import React from "react";

interface ShimmerProps {
  count: number;
  bgColor?: string;  
  shimmerColorStart?: string;  
  shimmerColorEnd?: string;  
}

const Shimmer: React.FC<ShimmerProps> = ({
  count,
  shimmerColorStart = "#f5f7fa", 
  shimmerColorEnd = "#c3cfe2", 
}) => {
  return (
    <div
      className="pt-6 px-6 pb-12"
      style={{
        background: `linear-gradient(135deg, ${shimmerColorStart} 0%, ${shimmerColorEnd} 100%)`,
      }}
    >
      {/* Header: Only skeleton for text */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
        <div className="h-12 w-48 bg-gray-200 rounded-lg animate-pulse" /> {/* Title Skeleton */}
        <div className="h-10 w-48 bg-gray-200 rounded-lg animate-pulse" /> {/* Sort Skeleton */}
      </div>

      {/* Products Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array(count)
          .fill(0)
          .map((_, index) => (
            <div
              key={index}
              className="group bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col transform hover:scale-105 pt-0 animate-pulse"
            >
              {/* Image Placeholder */}
              <div className="relative bg-gray-50 h-56 flex items-center justify-center p-4">
                <div className="bg-gray-200 h-32 w-32 rounded-lg" />
              </div>

              {/* CardHeader Section */}
              <div className="flex flex-col justify-between flex-grow p-4 space-y-2">
                {/* Title Skeleton */}
                <div className="h-6 w-4/5 bg-gray-200 rounded" />
                
                {/* Price & Category Section */}
                <div className="space-y-1">
                  <div className="h-7 w-20 bg-gray-200 rounded" />
                  <div className="h-4 w-24 bg-gray-200 rounded" />
                </div>
              </div>

              {/* Button Section */}
              <div className="p-4 pt-0">
                <div className="w-full h-10 bg-gray-200 rounded-lg flex items-center justify-center gap-2" />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Shimmer;
