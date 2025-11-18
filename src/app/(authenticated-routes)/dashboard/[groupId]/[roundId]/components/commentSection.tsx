"use client"
import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { useState } from "react";

interface CommentSectionProps {
  comments: {
    username: string;
    comment: string;
    date: string;
    profilePicture?: string;
  }[];
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments }) => {
  const [isCommentActive, setIsCommentActive] = useState(false);
  const [comment, setComment] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setComment(value);

    setIsCommentActive(value.trim() !== '');
  };

return (
    <div className="flex flex-col gap-4 p-4 border rounded-md my-6">
      <p className="font-bold text-base">Comments</p>
      <p>Add a comment</p>
      <Input
        value={comment}
        onChange={handleInputChange}
        placeholder="Type here..."
        className="border p-2 rounded"
      />
      <div className="flex justify-end">
        <div className="inline-block group relative">
          <Button
            variant="cubic"
            className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-auto border text-slate-800"
            disabled={!isCommentActive}
          >
            <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
            </span>
            <p>Comment</p>
          </Button>
          <button
            className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
            id="shadow-button"
          ></button>
        </div>
      </div>
      {isCommentActive && (
        <div className="comment-section">
          <Separator />
          <p className="font-bold my-6">All comments</p>
          <div className="flex flex-col gap-4">
            {comments.map((comment, index) => (
              <div key={index} className="flex justify-between items-start sm:items-center">
                <div className="flex items-start sm:items-center gap-4">
                  {comment.profilePicture ? (
                    <img
                      src={comment.profilePicture}
                      alt="Profile Picture"
                      className="rounded-full h-10 w-10 object-cover"
                      width={40}
                      height={40}
                    />
                  ) : (
                    <div className="rounded-full h-10 w-10 bg-slate-100 flex justify-center items-center">
                      <UserIcon className="h-5 w-5 text-gray-500" />
                    </div>
                  )}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:gap-2 sm:items-center">
                      <p className="font-semibold">{comment.username}</p>
                      <p className="text-gray-400 text-xs">| {comment.date}</p>
                    </div>
                    <p className="text-gray-500 text-sm break-words">{comment.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
