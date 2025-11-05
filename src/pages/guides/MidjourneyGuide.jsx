import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const MidjourneyGuide = () => {
  const tool = toolsData.find(t => t.id === 'midjourney');
  const toolIndex = toolsData.findIndex(t => t.id === 'midjourney');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'prompts', title: '프롬프트 작성법' },
    { id: 'parameters', title: '고급 파라미터' },
    { id: 'examples', title: '실전 예제' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      {/* 툴 소개 */}
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Midjourney란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Midjourney는 현존하는 <strong>최고 품질의 AI 이미지 생성 도구</strong>입니다.
          텍스트 설명만으로 초현실적이고 예술적인 이미지를 만들 수 있습니다.
        </p>

        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>아티스트와 디자이너가 컨셉 아트 제작할 때</li>
            <li>마케터가 고품질 비주얼 콘텐츠 필요할 때</li>
            <li>개인 프로젝트에 독특한 이미지가 필요할 때</li>
            <li>창의적인 아이디어를 시각화하고 싶을 때</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 최고 수준의 이미지 품질</li>
              <li>✓ 예술적이고 창의적인 결과</li>
              <li>✓ 활발한 디스코드 커뮤니티</li>
              <li>✓ 다양한 스타일과 버전</li>
              <li>✓ 지속적인 업데이트</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">주의사항</h3>
            <ul className="space-y-2 text-gray-700">
              <li>⚠ 무료 체험 종료 (유료 전용)</li>
              <li>⚠ 디스코드 사용 필수</li>
              <li>⚠ 학습 곡선이 약간 있음</li>
              <li>⚠ 정확한 재현은 어려움</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 시작하기 */}
      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">1단계: 디스코드 계정 만들기</h3>
            <p className="text-gray-700 mb-3">
              Midjourney는 디스코드 플랫폼에서 작동합니다.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Discord.com에서 무료 계정 생성</li>
              <li>이메일 인증 완료</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">2단계: Midjourney 가입</h3>
            <p className="text-gray-700 mb-3">
              Midjourney.com에서 구독 시작
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Basic Plan: $10/월 (200장/월)</li>
              <li>Standard Plan: $30/월 (무제한)</li>
              <li>Pro Plan: $60/월 (무제한 + 스텔스 모드)</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">3단계: Midjourney 디스코드 서버 입장</h3>
            <p className="text-gray-700 mb-3">
              가입 후 Midjourney 공식 디스코드 서버에 참여합니다.
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="font-bold mb-2">빠른 시작 팁</p>
            <p className="text-gray-700">
              #newbies 채널에서 다른 사람들의 프롬프트를 보면서 배우는 것이 가장 빠릅니다!
            </p>
          </div>
        </div>
      </section>

      {/* 프롬프트 작성법 */}
      <section id="prompts" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">프롬프트 작성법</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-4">기본 명령어</h3>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono">
              /imagine prompt: [당신의 설명]
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">좋은 프롬프트의 구조</h3>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
              <p className="font-mono text-sm mb-4">
                [주제] + [스타일] + [디테일] + [조명] + [분위기]
              </p>
              <p className="text-gray-700 mb-2">예시:</p>
              <p className="font-mono text-sm bg-white p-3 rounded">
                a cyberpunk cat, neon lights, detailed fur, dramatic lighting, futuristic cityscape
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">자주 쓰는 스타일 키워드</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded">
                <p className="font-bold mb-2">예술 스타일</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• photorealistic</li>
                  <li>• watercolor</li>
                  <li>• oil painting</li>
                  <li>• anime</li>
                  <li>• 3D render</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <p className="font-bold mb-2">분위기</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• cinematic</li>
                  <li>• dramatic</li>
                  <li>• peaceful</li>
                  <li>• epic</li>
                  <li>• mysterious</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <p className="font-bold mb-2">조명</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• golden hour</li>
                  <li>• studio lighting</li>
                  <li>• neon lights</li>
                  <li>• soft light</li>
                  <li>• dramatic shadows</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 고급 파라미터 */}
      <section id="parameters" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">고급 파라미터</h2>

        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">--ar (Aspect Ratio)</h3>
            <p className="text-gray-700 mb-2">이미지 비율 설정</p>
            <code className="bg-gray-100 px-2 py-1 rounded">--ar 16:9</code>
            <code className="bg-gray-100 px-2 py-1 rounded ml-2">--ar 1:1</code>
            <code className="bg-gray-100 px-2 py-1 rounded ml-2">--ar 9:16</code>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">--stylize (--s)</h3>
            <p className="text-gray-700 mb-2">예술적 강도 (0-1000, 기본 100)</p>
            <code className="bg-gray-100 px-2 py-1 rounded">--s 50</code>
            <span className="text-gray-600 ml-2">자연스러움</span>
            <code className="bg-gray-100 px-2 py-1 rounded ml-4">--s 750</code>
            <span className="text-gray-600 ml-2">매우 예술적</span>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">--v (Version)</h3>
            <p className="text-gray-700 mb-2">모델 버전 선택</p>
            <code className="bg-gray-100 px-2 py-1 rounded">--v 6</code>
            <span className="text-gray-600 ml-2">최신 버전</span>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">--chaos</h3>
            <p className="text-gray-700 mb-2">결과의 다양성 (0-100)</p>
            <code className="bg-gray-100 px-2 py-1 rounded">--chaos 50</code>
            <span className="text-gray-600 ml-2">더 다양한 결과</span>
          </div>
        </div>
      </section>

      {/* 실전 예제 */}
      <section id="examples" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">실전 예제</h2>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 1: 판타지 풍경</h3>
            <div className="bg-white p-4 rounded mb-3">
              <code className="text-sm">
                /imagine prompt: a magical floating island with waterfalls, ancient temples, lush forests, golden hour lighting, cinematic, highly detailed --ar 16:9 --v 6
              </code>
            </div>
            <p className="text-gray-700">
              결과: 황금빛 조명의 환상적인 공중 섬 풍경
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 2: 캐릭터 디자인</h3>
            <div className="bg-white p-4 rounded mb-3">
              <code className="text-sm">
                /imagine prompt: a cyberpunk warrior woman, neon purple hair, futuristic armor, dramatic pose, city lights background, photorealistic, 8k --ar 2:3 --s 250
              </code>
            </div>
            <p className="text-gray-700">
              결과: 사이버펑크 스타일의 전사 캐릭터
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 3: 제품 사진</h3>
            <div className="bg-white p-4 rounded mb-3">
              <code className="text-sm">
                /imagine prompt: luxury perfume bottle, elegant design, soft studio lighting, white background, product photography, minimalist, high-end --ar 4:5
              </code>
            </div>
            <p className="text-gray-700">
              결과: 고급스러운 제품 사진
            </p>
          </div>
        </div>
      </section>

      {/* 다음 단계 */}
      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">더 배우기</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Midjourney 공식 문서 읽기</li>
              <li>✓ 커뮤니티 갤러리 둘러보기</li>
              <li>✓ 프롬프트 엔지니어링 연습</li>
              <li>✓ 다양한 스타일 실험</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">다른 도구 탐색</h3>
            <ul className="space-y-2 text-gray-700">
              <li>→ DALL-E: 더 정확한 프롬프트 해석</li>
              <li>→ Leonardo.ai: 게임 아트 특화</li>
              <li>→ Runway: 이미지를 영상으로</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">시작할 준비되셨나요?</h3>
          <p className="mb-6">Midjourney로 상상을 현실로 만들어보세요</p>
          <a
            href={tool?.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Midjourney 시작하기 →
          </a>
        </div>
      </section>
    </GuideLayout>
  );
};

export default MidjourneyGuide;
