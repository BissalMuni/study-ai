import { tips } from '../../data/toolsData';

const Tips = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12">초보자를 위한 팁</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {tips.map((tip, index) => (
            <div key={index} className="card p-6 text-center">
              <div className="text-5xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
              <p className="text-gray-600 text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tips;
