import type { ProductProofPoint } from "~/types/product";

interface MilestoneProofPointsProps {
  proofPoints: ProductProofPoint[];
}

const MilestoneProofPoints = ({ proofPoints }: MilestoneProofPointsProps) => {
  return (
    <div>
      {proofPoints.map((pp) => (
        <div key={pp.pk}>{pp.name}</div>
      ))}
    </div>
  );
};

export default MilestoneProofPoints;
