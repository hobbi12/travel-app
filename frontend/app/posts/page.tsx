// app/posts/page.tsx
import Link from "next/link";
import Search from "../components/search";

interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface News {
  status: string;
  totalResults: number;
  articles: Article[];
}

export default async function Posts() {
  const res = await fetch(
    "https://newsapi.org/v2/everything?q=bitcoin&language=en&apiKey=e6447eeb6310474caad1d47429fc8a4f",
    { next: { revalidate: 1800 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch news");
  }

  const news: News = await res.json();

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* 🔍 Search Component */}
        <div className="mb-10">
          <Search />
        </div>

        {/* 📰 Header */}
        <h2 className="text-3xl font-bold mb-8 text-center">Latest Tech News</h2>

        {/* 🧱 Articles Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {news.articles.map((article, index) => (
            <Link
              key={index}
              href={`/posts/${index}`}
            //   target="_blank"
              className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* 🖼️ Image */}
              {article.urlToImage ? (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* 📝 Content */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                    {article.description || "No description available."}
                  </p>
                </div>

                <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 flex justify-between items-center">
                  <span>{article.source.name}</span>
                  <span>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
