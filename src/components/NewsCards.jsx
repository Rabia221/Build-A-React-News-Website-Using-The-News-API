import React, { useEffect, useState } from "react";

const NewsCards = () => {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const apiKey = "cd65a44916394e67a2bae13f3b92301c";
  const category = "business"; 

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`
        );
        const data = await res.json();
        if (data.status !== "ok") throw new Error(data.message);
        setArticles(data.articles || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading)
    return <p className="text-center text-gray-600 mt-10">Loading news...</p>;
  if (error)
    return <p className="text-center text-red-600 mt-10">Error: {error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 py-10 px-28">
      {/* Heading */}
      <h1 className="text-6xl font-semiblod text-center text-gray-800 mb-7">
        See the Latest News
      </h1>

      {/* Nav Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {[
          "general",
          "business",
          "entertainment",
          "health",
          "science",
          "sports",
          "technology",
        ].map((cat, index) => (
        <button
  key={index}
  className="bg-gray-100 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition font-medium text-sm capitalize"
>


            {cat}
          </button>
        ))}
      </div>

      {/* News Cards Grid */}
      <div className="grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {articles.map((article, index) => (
          <div
            key={index}
            className="bg-white  rounded overflow-hidden shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1 duration-300"
          >
            <img
              src={article.urlToImage || "https://via.placeholder.com/400x200"}
              alt="news"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
                {article.title}
              </h2>
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {article.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsCards;
