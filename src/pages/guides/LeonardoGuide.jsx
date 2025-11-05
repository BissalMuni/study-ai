import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const LeonardoGuide = () => {
  const tool = toolsData.find(t => t.id === 'leonardo');
  const toolIndex = toolsData.findIndex(t => t.id === 'leonardo');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'models', title: '모델 선택하기' },
    { id: 'canvas', title: 'AI 캔버스 활용' },
    { id: 'examples', title: '실전 예제' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      {/* 툴 소개 */}
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Leonardo.ai란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Leonardo.ai는 <strong>게임 아트와 일러스트에 특화된</strong> AI 이미지 생성 도구입니다.
          매일 무료 크레딧을 제공하여 부담 없이 시작할 수 있습니다.
        </p>

        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>게임 개발자가 캐릭터와 배경 제작할 때</li>
            <li>판타지/SF 일러스트가 필요한 크리에이터</li>
            <li>무료로 많이 생성해보고 싶은 초보자</li>
            <li>3D 텍스처와 패턴이 필요한 디자이너</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 매일 150 무료 크레딧</li>
              <li>✓ 게임/일러스트 특화 모델</li>
              <li>✓ AI 캔버스로 이미지 편집</li>
              <li>✓ 3D 텍스처 생성 가능</li>
              <li>✓ 커뮤니티 피드 활발</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">주의사항</h3>
            <ul className="space-y-2 text-gray-700">
              <li>⚠ 사실적 이미지는 약함</li>
              <li>⚠ 일일 크레딧 제한</li>
              <li>⚠ 학습 곡선이 있음</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 시작하기 */}
      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">1단계: 무료 계정 만들기</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>leonardo.ai 접속</li>
              <li>Sign Up 클릭</li>
              <li>이메일 또는 Google 계정으로 가입</li>
              <li>매일 150 크레딧 자동 충전!</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">2단계: 인터페이스 이해하기</h3>
            <div className="space-y-3 text-gray-700">
              <p><strong>Image Generation:</strong> 텍스트로 이미지 생성</p>
              <p><strong>AI Canvas:</strong> 생성된 이미지 편집</p>
              <p><strong>Community Feed:</strong> 다른 사람 작품 보기</p>
              <p><strong>Your Creations:</strong> 내가 만든 이미지 모음</p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="font-bold mb-2">빠른 시작 팁</p>
            <p className="text-gray-700">
              Community Feed에서 마음에 드는 이미지를 클릭하면 사용된 프롬프트를
              볼 수 있어요. 그대로 따라해보면 빠르게 배울 수 있습니다!
            </p>
          </div>
        </div>
      </section>

      {/* 모델 선택하기 */}
      <section id="models" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">모델 선택하기</h2>

        <p className="text-gray-700 mb-6">
          Leonardo.ai의 가장 큰 장점은 다양한 스타일의 AI 모델을 선택할 수 있다는 것입니다.
        </p>

        <div className="space-y-4">
          <div className="border-l-4 border-purple-500 bg-purple-50 p-6 rounded-r-lg">
            <h3 className="font-bold text-lg mb-2">Leonardo Diffusion XL</h3>
            <p className="text-gray-700 mb-2">범용 고품질 모델 - 대부분의 용도에 추천</p>
            <p className="text-sm text-gray-600">사용처: 일반적인 이미지, 콘텐츠 제작</p>
          </div>

          <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded-r-lg">
            <h3 className="font-bold text-lg mb-2">RPG 4.0</h3>
            <p className="text-gray-700 mb-2">판타지 게임 아트 특화</p>
            <p className="text-sm text-gray-600">사용처: 판타지 캐릭터, 마법 아이템, 던전</p>
          </div>

          <div className="border-l-4 border-green-500 bg-green-50 p-6 rounded-r-lg">
            <h3 className="font-bold text-lg mb-2">3D Animation Style</h3>
            <p className="text-gray-700 mb-2">3D 애니메이션 스타일</p>
            <p className="text-sm text-gray-600">사용처: 픽사 스타일 캐릭터, 애니메이션</p>
          </div>

          <div className="border-l-4 border-orange-500 bg-orange-50 p-6 rounded-r-lg">
            <h3 className="font-bold text-lg mb-2">Anime Pastel Dream</h3>
            <p className="text-gray-700 mb-2">파스텔톤 애니메이션 스타일</p>
            <p className="text-sm text-gray-600">사용처: 애니메이션 캐릭터, 일러스트</p>
          </div>

          <div className="border-l-4 border-red-500 bg-red-50 p-6 rounded-r-lg">
            <h3 className="font-bold text-lg mb-2">PhotoReal</h3>
            <p className="text-gray-700 mb-2">사실적인 사진 스타일</p>
            <p className="text-sm text-gray-600">사용처: 제품 사진, 인물 사진</p>
          </div>
        </div>
      </section>

      {/* AI 캔버스 활용 */}
      <section id="canvas" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">AI 캔버스 활용</h2>

        <p className="text-gray-700 mb-6">
          AI Canvas는 생성된 이미지를 편집하고 확장할 수 있는 강력한 도구입니다.
        </p>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">주요 기능</h3>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <p className="font-bold mb-2">✏️ Sketch to Image</p>
                <p className="text-sm">간단한 스케치를 완성된 그림으로</p>
              </div>
              <div>
                <p className="font-bold mb-2">🎨 Inpainting</p>
                <p className="text-sm">이미지 일부분만 다시 생성</p>
              </div>
              <div>
                <p className="font-bold mb-2">📐 Outpainting</p>
                <p className="text-sm">이미지를 바깥으로 확장</p>
              </div>
              <div>
                <p className="font-bold mb-2">🔄 Variations</p>
                <p className="text-sm">비슷한 스타일의 변형 생성</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">실용 예제: 캐릭터 수정하기</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>원하는 캐릭터 이미지 생성</li>
              <li>AI Canvas에서 열기</li>
              <li>마스크 툴로 수정하고 싶은 부분 선택</li>
              <li>프롬프트에 원하는 변경사항 입력</li>
              <li>Generate로 해당 부분만 재생성</li>
            </ol>
          </div>
        </div>
      </section>

      {/* 실전 예제 */}
      <section id="examples" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">실전 예제</h2>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 1: 판타지 게임 캐릭터</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>모델:</strong> RPG 4.0</p>
              <p className="text-sm mb-2"><strong>프롬프트:</strong></p>
              <code className="text-sm">
                epic fantasy warrior, heavy armor, glowing sword, dynamic pose,
                detailed character design, game art style
              </code>
            </div>
            <p className="text-gray-700">
              결과: 게임에 바로 사용 가능한 전사 캐릭터
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 2: SF 환경 배경</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>모델:</strong> Leonardo Diffusion XL</p>
              <p className="text-sm mb-2"><strong>프롬프트:</strong></p>
              <code className="text-sm">
                futuristic cyberpunk city, neon lights, flying cars,
                rain, detailed architecture, game environment art, wide angle
              </code>
            </div>
            <p className="text-gray-700">
              결과: 사이버펑크 게임 배경
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 3: 애니메이션 캐릭터</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>모델:</strong> 3D Animation Style</p>
              <p className="text-sm mb-2"><strong>프롬프트:</strong></p>
              <code className="text-sm">
                cute robot character, big eyes, friendly smile,
                colorful design, pixar style, character sheet
              </code>
            </div>
            <p className="text-gray-700">
              결과: 픽사 스타일의 귀여운 로봇 캐릭터
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 4: 게임 아이템</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>모델:</strong> RPG 4.0</p>
              <p className="text-sm mb-2"><strong>프롬프트:</strong></p>
              <code className="text-sm">
                legendary magic staff, glowing crystals, intricate details,
                game item icon, transparent background, high quality
              </code>
            </div>
            <p className="text-gray-700">
              결과: 게임 인벤토리용 마법 지팡이 아이콘
            </p>
          </div>
        </div>
      </section>

      {/* 다음 단계 */}
      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">더 배우기</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 다양한 모델 실험해보기</li>
              <li>✓ AI Canvas로 이미지 편집</li>
              <li>✓ 커뮤니티 피드에서 영감 얻기</li>
              <li>✓ 유료 플랜으로 더 많이 생성</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">다른 도구 탐색</h3>
            <ul className="space-y-2 text-gray-700">
              <li>→ Midjourney: 예술적 이미지</li>
              <li>→ DALL-E: 정확한 프롬프트 해석</li>
              <li>→ Runway: 이미지를 영상으로</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-500 to-pink-500 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">시작할 준비되셨나요?</h3>
          <p className="mb-6">Leonardo.ai로 게임 아트를 만들어보세요</p>
          <a
            href={tool?.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Leonardo.ai 시작하기 →
          </a>
        </div>
      </section>
    </GuideLayout>
  );
};

export default LeonardoGuide;
