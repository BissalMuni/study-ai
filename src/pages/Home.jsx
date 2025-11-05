import Hero from '../components/home/Hero';
import ToolCard from '../components/home/ToolCard';
import StartSteps from '../components/home/StartSteps';
import ProjectIdeas from '../components/home/ProjectIdeas';
import Tips from '../components/home/Tips';
import { imageAITools, videoAITools, avatarAITools } from '../data/toolsData';

const Home = () => {
  return (
    <>
      <Hero />

      {/* Tools Section */}
      <section id="tools" className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-4">생성형 AI 도구 모음</h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            이미지, 영상, 아바타를 만드는 최고의 AI 도구들
          </p>

          {/* 이미지 생성 AI */}
          <div className="mb-20">
            <div className="flex items-center justify-center mb-8">
              <span className="text-3xl mr-3">🎨</span>
              <h3 className="text-3xl font-bold text-gray-900">이미지 생성 AI</h3>
            </div>
            <p className="text-lg text-gray-600 text-center mb-8">
              텍스트 설명만으로 상상 속 이미지를 만들어보세요
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {imageAITools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>

          {/* 영상 생성 AI */}
          <div className="mb-20">
            <div className="flex items-center justify-center mb-8">
              <span className="text-3xl mr-3">🎬</span>
              <h3 className="text-3xl font-bold text-gray-900">영상 생성 AI</h3>
            </div>
            <p className="text-lg text-gray-600 text-center mb-8">
              텍스트나 이미지로 움직이는 영상을 생성하세요
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {videoAITools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>

          {/* AI 아바타 */}
          <div>
            <div className="flex items-center justify-center mb-8">
              <span className="text-3xl mr-3">👤</span>
              <h3 className="text-3xl font-bold text-gray-900">AI 아바타 & 비디오</h3>
            </div>
            <p className="text-lg text-gray-600 text-center mb-8">
              사진 한 장으로 말하는 아바타 영상을 만들어보세요
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {avatarAITools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <StartSteps />
      <ProjectIdeas />
      <Tips />
    </>
  );
};

export default Home;
