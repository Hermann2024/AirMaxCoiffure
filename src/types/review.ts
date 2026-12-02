export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type CreateReviewInput = {
  author: string;
  rating: number;
  comment: string;
};
