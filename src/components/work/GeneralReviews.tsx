"use client";

import { useState } from "react";
import { reviews, Review } from "@/data/reviews";
import { Star, ChevronDown, ChevronUp, User } from "lucide-react";

export default function GeneralReviews() {
  const [showAll, setShowAll] = useState(false);

  const initialCount = 6;
  const displayedReviews = showAll ? reviews : reviews.slice(0, initialCount);
  const remainingCount = reviews.length - initialCount;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFull = rating >= star;
          const isHalf = rating >= star - 0.5 && rating < star;
          return (
            <Star
              key={star}
              className={`h-4 w-4 ${
                isFull
                  ? "fill-amber-500 text-amber-500"
                  : isHalf
                  ? "fill-amber-500/50 text-amber-500"
                  : "fill-slate-200 text-slate-300"
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="mt-20 border-t border-[#e6e4de] pt-16">
      {/* Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#c6a568]/40 px-3.5 py-1 text-xs font-mono font-bold text-[#0e0f12] border border-[#d8bd83]/60">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span>4.9 / 5.0 Rating &amp; Reviews</span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-[#16171b] sm:text-3xl">
          What Clients &amp; Collaborators Say
        </h3>
        <p className="text-sm text-[#63615c]">
          Verified feedback from client project leads, system stakeholders, and users.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedReviews.map((rev: Review) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6e4de] bg-white p-6 shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-[#0e0f12]/40 hover:bg-white hover:shadow-lg hover:shadow-[#c6a568]/10"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                {renderStars(rev.rating)}
                <span className="font-mono text-[11px] text-slate-500">{rev.date}</span>
              </div>

              {rev.projectMentioned && (
                <span className="inline-block rounded-md bg-[#c6a568]/30 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0e0f12] border border-[#d8bd83]/50">
                  {rev.projectMentioned}
                </span>
              )}

              <p className="text-sm leading-relaxed text-[#63615c]">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-[#e6e4de]">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0e0f12] text-[#c6a568] border border-[#24252a]">
                <User className="h-4 w-4" />
              </div>
              <div className="overflow-hidden leading-tight">
                <div className="truncate text-sm font-semibold text-[#16171b]">{rev.name}</div>
                <div className="truncate text-xs text-slate-500">{rev.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More / Show Less Toggle Button */}
      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 rounded-full border border-[#e6e4de] bg-white px-6 py-3 text-sm font-bold text-[#16171b] transition-all hover:border-[#0e0f12]/40 hover:bg-[#fafaf7] hover:text-[#0e0f12] shadow-xs cursor-pointer"
        >
          {showAll ? (
            <>
              <span>Show Less Reviews</span>
              <ChevronUp className="h-4 w-4 text-[#0e0f12]" />
            </>
          ) : (
            <>
              <span>See More Reviews ({remainingCount} more)</span>
              <ChevronDown className="h-4 w-4 text-[#0e0f12]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
