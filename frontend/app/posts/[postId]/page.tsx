// app/posts/[postId]/page.tsx

import Search from "@/app/components/search";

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

export default async function PostDetailsPage({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params; // ✅ لازم await

  const index = Number(postId);
  console.log("Post ID:", index);

  const res = await fetch(
    "https://newsapi.org/v2/everything?q=bitcoin&language=en&apiKey=e6447eeb6310474caad1d47429fc8a4f",
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch post");

  const news: News = await res.json();
  const article = news.articles[index];

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto text-center mt-20">
        <h2 className="text-2xl font-semibold text-red-500">Article Not Found ❌</h2>
        <p className="text-gray-600 mt-4">Please go back and try another post.</p>
      </div>
    );
  }

  return (
    <div className="h-full py-5">
        <Search/>
        <div className=" max-w-3xl mx-auto  " >
            <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
                {article.urlToImage && (
                <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-full h-80 object-cover"
                />
                )}

                <div className="p-6">
                <h1 className="text-3xl font-bold mb-4 text-gray-900">{article.title}</h1>

                <p className="text-gray-600 mb-3">
                    📰 {article.source.name} •{" "}
                    <span className="text-sm text-gray-500">
                    {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                    {article.description || "No description available."}
                </p>

                <p className="text-gray-600 italic mb-6">{article.content || ""}</p>

                <a
                    href={article.url}
                    target="_blank"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    🔗 Read Full Article
                </a>
                </div>
            </div>
        </div>
    </div>
  );
}
