import { useEffect, useState } from "react";
import NewsItem from "./components/NewsItem";

function App() {
  const [newsData, saveNewsData] = useState([
    {
      author: "Not Found",
      content: "Not Found",
      description: "Not Found",
      publishedAt: "Not Found",
      source: {
        name: "Not Found",
      },
      title: "Not Found",
      urlToImage: "Not Found",
    },
  ]);

  const handleApiData = async () => {
    const res = await fetch(
      "https://newsapi.org/v2/everything?q=bitcoin&apiKey=API_KEY"
    );

    const data = await res.json();

    if (!data) {
      return alert("Error: No data fetched from api");
    }

    saveNewsData(data.articles);
  };

  useEffect(() => {
    handleApiData();
  }, []);

  return (
    <div className="container mx-auto mt-10">
      <h1 className="text-center text-2xl font-bold">All Headlines</h1>

      <p className="text-center text-sm text-gray-500">
        Find the latest news and headlines from around the world
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-10">
        {newsData.map((item, index) => {
          return (
            <NewsItem
              key={index}
              title={item.title}
              desc={item.description}
              author={item.author}
              content={item.content}
              publishedAt={item.publishedAt}
              source={item.source}
              urlToImage={item.urlToImage}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
