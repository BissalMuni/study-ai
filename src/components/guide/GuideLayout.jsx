import { Link } from 'react-router-dom';
import TableOfContents from './TableOfContents';

const GuideLayout = ({ tool, sections, children, prevGuide, nextGuide }) => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="text-primary hover:text-primary-700 font-semibold mb-4 inline-block">
            ← 홈으로 돌아가기
          </Link>
          <h1 className="text-5xl font-bold mb-4">{tool.name} 가이드</h1>
          <p className="text-xl text-gray-600 mb-4">{tool.description}</p>
          <a
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            {tool.name} 사이트 방문 ↗
          </a>
        </div>

        {/* Main Content with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Table of Contents */}
          <div className="lg:col-span-1">
            <TableOfContents sections={sections} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              {children}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              {prevGuide ? (
                <Link
                  to={`/guide/${prevGuide.id}`}
                  className="btn-secondary"
                >
                  ← {prevGuide.name}
                </Link>
              ) : (
                <div></div>
              )}
              {nextGuide ? (
                <Link
                  to={`/guide/${nextGuide.id}`}
                  className="btn-secondary"
                >
                  {nextGuide.name} →
                </Link>
              ) : (
                <div></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideLayout;
