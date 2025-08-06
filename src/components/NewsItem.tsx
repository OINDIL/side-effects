type newsItemType = {
  author: string;
  content: string;
  desc: string;
  publishedAt: string;
  source: {
    name: string;
  };
  title: string;
  urlToImage: string;
};

function NewsItem({
  author,
  content,
  desc,
  publishedAt,
  source,
  title,
  urlToImage,
}: newsItemType) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={urlToImage}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2">
          <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
            {source.name}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{desc}</p>

        {/* Content preview */}
        <p className="text-gray-500 text-xs mb-4 line-clamp-2">{content}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-600 text-xs font-semibold">
                {author}
              </span>
            </div>
            <span className="text-gray-700 text-sm font-medium">{author}</span>
          </div>

          <time className="text-gray-400 text-xs">
            {new Date(publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
      </div>
    </div>
  );
}

export default NewsItem;
