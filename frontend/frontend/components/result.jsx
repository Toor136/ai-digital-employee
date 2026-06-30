"use client";

export default function Result({ result }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-8 mt-8 text-black">

      <h2 className="text-2xl font-bold mb-6">
        Generated Content
      </h2>

      {/* Caption */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-2">
          Caption
        </h3>

        <p className="bg-gray-100 p-4 rounded-lg">
          {result.caption}
        </p>
      </div>

      {/* Hashtags */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-2">
          Hashtags
        </h3>

        <div className="flex flex-wrap gap-2">
          {result.hashtags?.map((tag, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-2">
          Call To Action
        </h3>

        <p className="bg-gray-100 p-4 rounded-lg">
          {result.cta}
        </p>
      </div>

      {/* Best Posting Time */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-2">
          Best Posting Time
        </h3>

        <p className="bg-gray-100 p-4 rounded-lg">
          {result.best_posting_time}
        </p>
      </div>

      {/* Reason */}
      <div>
        <h3 className="font-semibold text-lg mb-2">
          Why this content?
        </h3>

        <p className="bg-gray-100 p-4 rounded-lg">
          {result.reason}
        </p>
      </div>

    </div>
  );
}