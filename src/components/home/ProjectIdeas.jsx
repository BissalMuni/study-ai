import { Link } from 'react-router-dom';
import { projectIdeas } from '../../data/toolsData';

const ProjectIdeas = () => {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  };

  const difficultyText = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움'
  };

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12">재미있는 첫 프로젝트 아이디어</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {projectIdeas.map((project) => (
            <Link
              key={project.id}
              to={`/guide/${project.tool}`}
              className="card p-6 hover:transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4">{project.icon}</div>
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{project.description}</p>
              <span className={`${difficultyColors[project.difficulty]} px-3 py-1 rounded-full text-xs font-semibold`}>
                {difficultyText[project.difficulty]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectIdeas;
