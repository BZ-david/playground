import { useState } from "react";
import SkeletonLoader from "~/components/skeleton-loader";

interface ProductSkeletonProps {
  matches?: boolean;
}

const ProductSkeleton = ({ matches }: ProductSkeletonProps) => {
  const [imgageList] = useState([1, 2, 3, 4, 5]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <SkeletonLoader className="h-8 w-1/4 mb-4" />
        <div className="flex mb-4">
          <SkeletonLoader className="h-24 w-24 mr-4" />
          <SkeletonLoader className="h-24 w-24 mr-4" />
          <SkeletonLoader className="h-24 w-24 mr-4" />
        </div>
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-5/6 mb-4" />
        <div className="flex mb-4">
          {imgageList.map((image) => (
            <SkeletonLoader key={image} className="h-40 w-40 mr-4" />
          ))}
        </div>
      </div>
      <div>
        <SkeletonLoader className="h-8 w-1/2 mb-4" />
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-full mb-2" />
        <SkeletonLoader className="h-4 w-full mb-2" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
