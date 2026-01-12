import React from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import MediaSlider from "./MediaSlider";

function PortfolioCard({ post }) {
  return (
    <div className="flex flex-col">
      <div className="w-full lg:max-w-2xl mx-auto bg-white p-6 shadow-sm rounded-xl">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-gray-900">
          {post.title}
        </h1>

        {post.subtitle && (
          <p className="text-sm text-gray-500 mt-1">{post.subtitle}</p>
        )}

        {post.media && (
          <div className="mt-3">
            <MediaSlider media={post.media} />
          </div>
        )}

        {post.description &&
          post.description.map((para, i) => (
            <p key={i} className="text-base text-gray-700 mt-3 leading-relaxed">
              {para}
            </p>
          ))}

        {post.highlights?.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              Highlights
            </h3>

            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1.5">
              {post.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {post.links && (
          <p className="mt-5 text-sm text-gray-700 leading-relaxed border-l-2 border-blue-200 pl-3">
            <span className="font-medium text-gray-900">
              Explore this project,
            </span>{" "}
            {post.links.github && (
              <>
                check it out on{" "}
                <a
                  href={post.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-blue-700 font-semibold hover:text-blue-800"
                >
                  <FiGithub className="text-base" />
                  <span>View on GitHub</span>
                  <FiExternalLink className="text-xs opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </a>
                .
              </>
            )}
            {post.links.live && (
              <>
                {" "}
                or try the live version on{" "}
                <a
                  href={post.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-blue-700 font-medium"
                >
                  <span>Live</span>
                  <FiExternalLink className="text-xs opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </a>
                .
              </>
            )}
            {post.links.release && (
              <>
                {" "}
                You can also download the runnable(.exe) version from the{" "}
                <a
                  href={post.links.release}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-blue-700 font-medium"
                >
                  <span>Releases</span>
                  <FiExternalLink className="text-xs opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </a>
                .
              </>
            )}
          </p>
        )}

        {post.tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PortfolioCard;
