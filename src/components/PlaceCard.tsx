import React from "react";

export interface Place {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

type PlaceCardProps = {
  place: Place;
};

const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
   <div
  className="
    flex flex-col md:flex-row
    bg-neutral-primary-soft
    border border-default
    rounded-2xl
    overflow-hidden
    shadow-xs
    transition-all duration-300
    hover:shadow-lg
    md:max-w-3xl
    w-full
  "
>

      {/* Image */}
      <img
        src={place.imageUrl}
        alt={place.name}
        className="
          w-full h-56 md:h-auto md:w-64
          object-cover
        "
      />

      {/* Content */}
      <div className="flex flex-col justify-between p-6">
        <div>
          <h3 className="text-2xl font-semibold text-heading mb-3">
            {place.name}
          </h3>

          <p className="text-body text-sm leading-relaxed line-clamp-4">
            {place.description}
          </p>
        </div>

        <div className="mt-6">
          <button
            className="
              inline-flex items-center gap-2
              text-sm font-medium
              text-body
              bg-neutral-secondary-medium
              border border-default-medium
              px-5 py-2.5
              rounded-base
              hover:bg-neutral-tertiary-medium
              hover:text-heading
              transition
            "
          >
            ดูรายละเอียด
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;
