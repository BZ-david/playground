import React, { useState } from "react";
import { cn } from "~/lib/cn";
import Modal from "~/components/modal";
import { Text } from "~/components/text";
import StarRating from "~/components/star-rating";
import Input from "~/components/input";
import TextArea from "~/components/textarea";
import Button from "~/components/button";

export interface ReviewSubmitPayload {
  title: string;
  name: string;
  comment: string;
  email: string;
  rating: number;
}

export interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  imageSrc?: string;
  onSubmit?: (data: ReviewSubmitPayload) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  imageSrc,
  onSubmit,
}) => {
  const [rating, setRating] = useState(0);
  const [form, setForm] = useState({
    title: "",
    name: "",
    comment: "",
    email: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };
  const submit = () => {
    onSubmit?.({ ...form, rating });
    onClose();
  };
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="medium"
      heading={null}
      paddingClass="px-6"
    >
      <div className="relative">
        {imageSrc && (
          <img
            src={imageSrc}
            alt="review"
            className="w-36 mx-auto -mt-20 mb-2"
            loading="lazy"
          />
        )}
        <Text
          as="h3"
          weight="bold"
          className="text-center text-lg leading-8 mb-2"
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            preset="body"
            className="text-center text-sm leading-5 text-brand-text/70 max-w-[350px] mx-auto mb-6"
          >
            {subtitle}
          </Text>
        )}
        <div className="flex items-center justify-center mb-4">
          <StarRating
            ratingPercent={(rating / 5) * 100}
            sizeClass="text-2xl"
            hearts
            className="cursor-pointer"
          />
          <div className="ml-4 flex gap-1">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRating(r)}
                className={cn(
                  "text-2xl leading-6 font-[Times]",
                  r <= rating ? "text-brand-danger" : "text-brand-text/40"
                )}
              >
                ❤
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-6">
          <Input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="col-span-1"
          />
          <Input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="col-span-1"
          />
          <TextArea
            name="comment"
            placeholder="Comment"
            value={form.comment}
            onChange={handleChange}
            className="col-span-2"
            rows={4}
          />
          <Input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            type="email"
            className="col-span-2"
          />
        </div>
        <div className="flex items-center justify-center">
          <Button onClick={submit} className="px-8 py-3">
            Submit
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ReviewModal;
