import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const LumaGuide = () => {
  const tool = toolsData.find(t => t.id === 'luma');
  const toolIndex = toolsData.findIndex(t => t.id === 'luma');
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
        <h2 className="text-3xl font-bold mb-6">Luma AI Dream Machine이란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Luma AI는 <strong>초고속 AI 영상 생성</strong>으로 유명한 툴입니다.
          다른 툴보다 훨씬 빠른 속도로 자연스러운 움직임의 영상을 만들 수 있습니다.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 매우 빠른 생성 속도</li>
              <li>✓ 자연스러운 움직임</li>
              <li>✓ 간단한 인터페이스</li>
              <li>✓ 무료 사용 가능</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">단점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• 무료는 생성 횟수 제한</li>
              <li>• 정밀한 조정 어려움</li>
              <li>• 5초 영상만 생성</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4 mb-6">
          <li>
            <a href="https://lumalabs.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              LumaLabs.ai
            </a> 웹사이트 접속
          </li>
          <li>"Dream Machine" 클릭</li>
          <li>Google 계정으로 로그인</li>
          <li>무료 크레딧으로 바로 시작</li>
        </ol>

        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-3">💰 가격</h3>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Free:</strong> 월 30회 생성</li>
            <li><strong>Pro:</strong> $9.99/월 - 월 300회</li>
          </ul>
          <p className="text-sm text-gray-600 mt-3">
            💡 무료 플랜으로도 충분히 테스트 가능!
          </p>
        </div>
      </section>

      <section id="usage" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">사용법</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-semibold mb-4">텍스트-투-비디오</h3>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 ml-4">
              <li className="font-semibold">
                프롬프트 입력
                <div className="bg-gray-50 p-3 rounded mt-2 font-normal">
                  <p className="font-mono text-sm">
                    "A majestic eagle soaring over snow-capped mountains, cinematic camera movement"
                  </p>
                </div>
              </li>
              <li className="font-semibold">
                "Generate" 클릭
                <p className="font-normal mt-2 ml-6">약 30초-1분 내 생성 완료!</p>
              </li>
              <li className="font-semibold">
                결과 확인 및 다운로드
              </li>
            </ol>
          </div>

          <div className="border-l-4 border-pink-500 pl-6">
            <h3 className="text-2xl font-semibold mb-4">이미지-투-비디오</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
              <li>시작 이미지 업로드</li>
              <li>원하는 움직임을 텍스트로 설명 (선택)</li>
              <li>"Generate" 클릭</li>
              <li>이미지가 자연스럽게 움직이는 영상 생성</li>
            </ol>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg mt-6">
            <h3 className="text-xl font-bold mb-3">⚡ 생성 속도 비교</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Luma AI:</strong> 30초-1분</li>
              <li><strong>Runway:</strong> 1-2분</li>
              <li><strong>Pika:</strong> 30초-1분</li>
            </ul>
            <p className="text-sm text-gray-600 mt-3">
              Luma는 특히 빠른 생성 속도가 강점입니다!
            </p>
          </div>
        </div>
      </section>

      <section id="tips" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">팁</h2>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🎬 카메라 움직임 키워드</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Slow pan:</strong> 천천히 좌우 이동</li>
              <li><strong>Drone shot:</strong> 드론 촬영 느낌</li>
              <li><strong>Tracking shot:</strong> 피사체 따라가기</li>
              <li><strong>Zoom in/out:</strong> 줌인/아웃</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">💡 자연스러운 움직임</h3>
            <p className="text-gray-700 mb-3">
              Luma의 강점은 자연스러운 물리 법칙을 따르는 움직임입니다.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>물 흐르는 장면</li>
              <li>머리카락, 옷 날리는 모습</li>
              <li>동물 움직임</li>
              <li>카메라 패닝</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🚀 빠른 프로토타이핑</h3>
            <p className="text-gray-700">
              빠른 생성 속도 덕분에 여러 버전을 빠르게 테스트할 수 있습니다.
              마음에 드는 결과가 나올 때까지 다양하게 시도해보세요!
            </p>
          </div>
        </div>
      </section>

      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">Luma 마스터하기</h3>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">🎯 활용 팁</h4>
              <p className="text-gray-600 mb-3">
                Luma로 빠르게 여러 아이디어를 테스트한 후,
                마음에 드는 컨셉을 Runway로 고품질로 재생성하는 방법을 추천합니다.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">📖 학습 자료</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>
                  <a href="https://lumalabs.ai/examples" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Luma AI 예제 갤러리
                  </a>
                </li>
                <li>YouTube에서 "Luma AI tutorial" 검색</li>
                <li>커뮤니티에서 다른 사용자 프롬프트 참고</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </GuideLayout>
  );
};

export default LumaGuide;
