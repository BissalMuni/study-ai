import { Link } from 'react-router-dom';
import { startSteps } from '../../data/toolsData';

const StartSteps = () => {
  return (
    <section id="start" className="py-20 bg-white">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12">어떻게 시작할까요?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {startSteps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600 mb-6">{step.description}</p>
              <Link
                to={`/guide/${step.tool}`}
                className="text-primary hover:text-primary-700 font-semibold inline-flex items-center transition"
              >
                {step.title.split('으로')[0]} 가이드 →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StartSteps;
