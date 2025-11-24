type ReviewReply = {
  comment: string;
  createdAt: string;
};

export interface Review {
  node: {
    createdAt: string;
    id: string;
    title: string;
    name: string;
    email: string;
    comment: string;
    rating: number;
    status: string;
    reply: ReviewReply | null;
  };
}

export interface ReviewStats {
  averageRating: number;
  totalCount: number;
  percentageCountFive: number;
  percentageCountFour: number;
  percentageCountThree: number;
  percentageCountTwo: number;
  percentageCountOne: number;
}
