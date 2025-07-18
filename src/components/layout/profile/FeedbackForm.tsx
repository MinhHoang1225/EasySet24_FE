import { useState } from "react";
import { Star } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { submitHotelFeedback } from "@/services/profile";
import { toast } from "sonner";

export default function FeedbackForm() {
  const totalStars = 5;
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (rating === 0 || comment.trim() === "") {
      toast.error("Please fill in both rating and comment.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user?.id) {
      toast.error("Please log in again.");
      return;
    }

    try {
      const feedback = await submitHotelFeedback({
        rating,
        comment,
        user_id: user.id,
      });

      toast.success("Send feedback successfully!");
      alert("Thank you for your feedback!");
      setRating(0);
      setComment("");
      console.log("Feedback sent: ", feedback);
    } catch (err) {
      toast.error(" Send feedback failed!");
    }
  };

  return (
    <div className="justify-center items-center flex h-screen">
      <div className="w-[600px] bg-gray-100 p-4 rounded-lg shadow-md">
        <img
          src="/assets/images/feedback-form.png"
          alt="Feedback Banner"
          className="w-full h-[300px]"
        />

        <div className="flex flex-col items-center py-4">
          <div className="text-xs text-root-primary-50 font-bold">Share your experience</div>
          <div className="text-xs text-black">Your feedback helps us improve our service quality</div>
        </div>

        <h1 className="text-black mb-2">Overall Rating</h1>
        <div className="flex space-x-2 mb-4">
          {[...Array(totalStars)].map((_, index) => {
            const starNumber = index + 1;
            return (
              <Star
                key={index}
                onClick={() => setRating(starNumber)}
                onMouseEnter={() => setHoverRating(starNumber)}
                onMouseLeave={() => setHoverRating(0)}
                className={`w-6 h-6 cursor-pointer ${
                  starNumber <= (hoverRating || rating)
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-yellow-500"
                }`}
              />
            );
          })}
        </div>

        <h1 className="text-black mb-2">Detailed feedback</h1>
        <Textarea
          placeholder="Please share your experience about hotel, service,..."
          className="text-xs border-root-gray-400 h-32 rounded-xs"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex justify-center space-x-4 mt-6">
          <Button type="button" onClick={handleSubmit}>
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}
