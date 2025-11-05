import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const PikaGuide = () => {
  const tool = toolsData.find(t => t.id === 'pika');
  const toolIndex = toolsData.findIndex(t => t.id === 'pika');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'usage', title: '사용법' },
    { id: 'tips', title: '팁' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Pika Labs란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Pika는 간단하고 빠르게 AI 영상을 만들 수 있는 툴입니다.
          디스코드 기반 커뮤니티에서 다른 사용자들의 작품도 함께 볼 수 있어 영감을 얻기 좋습니다.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 빠른 생성 속도</li>
              <li>✓ 간단한 인터페이스</li>
              <li>✓ 커뮤니티 활발</li>
              <li>✓ 무료 크레딧 제공</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">단점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• 디스코드 사용 필요</li>
              <li>• 짧은 영상만 생성</li>
              <li>• 정밀한 조정 제한</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>
        <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
          <li>
            <a href="https://pika.art" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Pika.art
            </a> 웹사이트 접속
          </li>
          <li>"Try Pika" 또는 디스코드 서버 참여</li>
          <li>디스코드 계정으로 로그인</li>
          <li>무료 크레딧 자동 지급</li>
        </ol>

        <div className="bg-blue-50 p-6 rounded-lg mt-6">
          <h3 className="text-xl font-bold mb-3">💰 가격</h3>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Free:</strong> 매일 무료 크레딧</li>
            <li><strong>Standard:</strong> $8/월 - 700 크레딧/월</li>
            <li><strong>Pro:</strong> $28/월 - 2,000 크레딧/월</li>
          </ul>
        </div>
      </section>

      <section id="usage" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">사용법</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-semibold mb-4">웹 인터페이스 (추천)</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
              <li>Pika.art에서 "Create" 버튼 클릭</li>
              <li>프롬프트 입력 (영어 권장)
                <div className="bg-gray-50 p-3 rounded mt-2 font-mono text-sm">
                  예: "A serene waterfall in a lush forest, golden hour lighting"
                </div>
              </li>
              <li>스타일 선택 (Realistic, Anime, 3D 등)</li>
              <li>"Generate" 클릭</li>
              <li>약 30초-1분 후 결과 확인</li>
            </ol>
          </div>

          <div className="border-l-4 border-purple-500 pl-6">
            <h3 className="text-2xl font-semibold mb-4">디스코드 사용법</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
              <li>Pika 디스코드 서버 입장</li>
              <li>생성 채널 중 하나 선택</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">/create</code> 명령어 입력</li>
              <li>프롬프트 작성 후 엔터</li>
              <li>다른 사용자들의 생성 결과도 실시간 확인 가능</li>
            </ol>
          </div>
        </div>
      </section>

      <section id="tips" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">팁</h2>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🎨 스타일 키워드</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>cinematic (영화 같은)</li>
              <li>anime style (애니메이션 스타일)</li>
              <li>3D render (3D 렌더링)</li>
              <li>watercolor painting (수채화)</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">💡 커뮤니티 활용</h3>
            <p className="text-gray-700">
              디스코드에서 다른 사용자들의 프롬프트를 참고하면 빠르게 배울 수 있습니다.
              마음에 드는 결과물의 프롬프트를 저장해두세요!
            </p>
          </div>
        </div>
      </section>

      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>
        <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-8 rounded-lg">
          <p className="text-lg mb-4">
            Pika에 익숙해졌다면 Runway Gen-3로 더 고급 기능을 탐색해보세요!
          </p>
        </div>
      </section>
    </GuideLayout>
  );
};

export default PikaGuide;
