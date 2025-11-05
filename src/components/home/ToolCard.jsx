import { Link } from 'react-router-dom';

const ToolCard = ({ tool }) => {
  const { id, name, badge, badgeColor, rating, description, features, website } = tool;

  const renderStars = (count) => {
    return '⭐'.repeat(count);
  };

  return (
    <div className="card p-6 relative hover:transform hover:-translate-y-2 transition-all duration-300">
      {/* Badge */}
      <div className={`${badgeColor} text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4`}>
        {badge}
      </div>

      {/* Tool Name */}
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{name}</h3>

      {/* Rating */}
      <div className="text-yellow-500 text-xl mb-3">
        {renderStars(rating)}
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-4">{description}</p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="text-gray-700 flex items-start">
            <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex flex-col gap-3 mt-auto">
        <Link
          to={`/guide/${id}`}
          className="bg-primary hover:bg-primary-600 text-white font-semibold py-2 px-4 rounded-lg text-center transition"
        >
          사용법 보기
        </Link>
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white hover:bg-gray-50 text-primary border-2 border-primary font-semibold py-2 px-4 rounded-lg text-center transition"
        >
          사이트 방문 ↗
        </a>
      </div>
    </div>
  );
};

export default ToolCard;
