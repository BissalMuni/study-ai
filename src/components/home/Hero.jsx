const Hero = () => {
  const scrollToTools = () => {
    const element = document.getElementById('tools');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-primary-50 to-purple-50 pt-32 pb-20">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            초보자를 위한 생성형 AI 가이드
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
            텍스트만 입력하면 이미지와 영상이 만들어집니다.<br />
            상상을 현실로, 누구나 쉽게 AI 크리에이터!
          </p>
          <button
            onClick={scrollToTools}
            className="btn-primary text-lg inline-block"
          >
            시작하기 →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
