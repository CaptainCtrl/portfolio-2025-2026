import React, { useEffect, useState } from "react";
import PortfolioCard from "./PortfolioCard";
import data from "../data/portfolio-data";

function Portfolio({ filter }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1000));
      setPosts(data);
    } catch (error) {
      console.error("Error fetching portfolio data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts =
    filter === "all"
      ? posts
      : posts.filter((post) => post.tags.includes(filter));

  return (
    <div className="flex flex-col gap-4">
      {loading ? (
        <div className="w-8 h-8 border-4 border-gray-300 border-t-gray-700 rounded-full animate-spin"></div>
      ) : (
        filteredPosts.map((post) => <PortfolioCard key={post.id} post={post} />)
      )}
    </div>
  );
}

export default Portfolio;
