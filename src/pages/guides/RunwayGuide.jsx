import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const RunwayGuide = () => {
  const tool = toolsData.find(t => t.id === 'runway');
  const toolIndex = toolsData.findIndex(t => t.id === 'runway');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'text-to-video', title: '텍스트-투-비디오' },
    { id: 'image-to-video', title: '이미지-투-비디오' },
    { id: 'examples', title: '실전 예제' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      {/* 툴 소개 */}
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Runway Gen-3란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Runway는 AI 기술로 영상을 생성하는 <strong>최첨단 툴</strong>입니다.
          할리우드 영화 제작자들도 사용하는 전문가급 퀄리티를 텍스트 입력만으로 만들 수 있습니다.
        </p>

        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>창의적인 아이디어를 영상으로 표현하고 싶은 크리에이터</li>
            <li>프로토타입 영상을 빠르게 만들고 싶은 영화 제작자</li>
            <li>상상 속 장면을 현실로 만들고 싶은 아티스트</li>
            <li>독특한 소셜 미디어 콘텐츠를 만들고 싶은 사람</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 영화급 고품질 영상</li>
              <li>✓ 텍스트만으로 영상 생성</li>
              <li>✓ 이미지를 동영상으로 변환</li>
              <li>✓ 직관적인 인터페이스</li>
              <li>✓ 무료 크레딧 제공</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">단점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• 생성 시간이 다소 소요됨</li>
              <li>• 무료 크레딧은 제한적</li>
              <li>• 정확한 결과 보장 어려움</li>
              <li>• 긴 영상 생성은 비용 높음</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 시작하기 */}
      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-semibold mb-4">1단계: 계정 생성</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
              <li>
                <a href="https://runwayml.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Runway 공식 웹사이트
                </a>에 접속
              </li>
              <li>"Sign up" 클릭하여 계정 생성</li>
              <li>이메일 또는 Google 계정으로 가입</li>
              <li>무료 크레딧 자동 지급 (약 125 크레딧)</li>
            </ol>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">💰 가격 정보</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Free:</strong> 125 크레딧 (약 5초 영상 25개)</li>
              <li><strong>Standard:</strong> $12/월 - 625 크레딧/월</li>
              <li><strong>Pro:</strong> $28/월 - 2,250 크레딧/월</li>
            </ul>
            <p className="text-sm text-gray-600 mt-3">
              💡 팁: 무료 크레딧으로 충분히 테스트 가능합니다!
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">2단계: 대시보드 둘러보기</h3>
            <ul className="space-y-3 text-gray-700">
              <li><strong>왼쪽 사이드바:</strong> 프로젝트, Gen-3 Alpha, 기타 AI 도구</li>
              <li><strong>메인 영역:</strong> 생성 인터페이스</li>
              <li><strong>오른쪽 상단:</strong> 크레딧 잔액 확인</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 텍스트-투-비디오 */}
      <section id="text-to-video" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">텍스트-투-비디오 (Text to Video)</h2>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <p className="text-lg font-semibold mb-3">
              상상하는 장면을 텍스트로 설명하면 AI가 영상으로 만들어줍니다!
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">기본 사용법</h3>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 ml-4">
              <li className="font-semibold">
                Gen-3 Alpha 선택
                <p className="font-normal mt-2 ml-6">사이드바에서 "Gen-3 Alpha" 클릭</p>
              </li>
              <li className="font-semibold">
                프롬프트 입력
                <p className="font-normal mt-2 ml-6">
                  영어로 원하는 장면을 상세하게 설명<br/>
                  예: "A golden retriever puppy running through a field of sunflowers at sunset"
                </p>
              </li>
              <li className="font-semibold">
                설정 조정
                <p className="font-normal mt-2 ml-6">
                  Duration: 5초 또는 10초 선택<br/>
                  Resolution: 1280x768 추천
                </p>
              </li>
              <li className="font-semibold">
                생성하기
                <p className="font-normal mt-2 ml-6">"Generate" 버튼 클릭 (약 1-2분 소요)</p>
              </li>
            </ol>
          </div>

          <div className="border-l-4 border-primary pl-6 my-6">
            <h3 className="text-xl font-bold mb-3">✍️ 좋은 프롬프트 작성법</h3>
            <div className="space-y-4 text-gray-700">
              <div>
                <p className="font-semibold mb-2">구체적으로 설명하기</p>
                <div className="bg-red-50 p-3 rounded mb-2">
                  <span className="text-red-700">❌ 나쁜 예:</span> "A cat"
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <span className="text-green-700">✓ 좋은 예:</span> "A fluffy white Persian cat sitting on a velvet cushion, looking directly at camera with green eyes, soft studio lighting"
                </div>
              </div>

              <div>
                <p className="font-semibold mb-2">카메라 움직임 명시</p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Slow pan left/right (천천히 좌우 이동)</li>
                  <li>Zoom in/out (줌인/아웃)</li>
                  <li>Tracking shot (따라가는 샷)</li>
                  <li>Static shot (고정 샷)</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold mb-2">조명과 분위기</p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Golden hour lighting</li>
                  <li>Cinematic moody atmosphere</li>
                  <li>Bright daylight</li>
                  <li>Neon lights at night</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 이미지-투-비디오 */}
      <section id="image-to-video" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">이미지-투-비디오 (Image to Video)</h2>

        <p className="text-lg text-gray-700 mb-6">
          정지된 사진을 움직이는 영상으로 만들어보세요!
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-semibold mb-4">사용 방법</h3>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 ml-4">
              <li className="font-semibold">
                이미지 업로드
                <p className="font-normal mt-2 ml-6">
                  "Upload Image" 버튼으로 사진 선택<br/>
                  권장: 고해상도, 명확한 피사체
                </p>
              </li>
              <li className="font-semibold">
                움직임 설명 (선택사항)
                <p className="font-normal mt-2 ml-6">
                  원하는 움직임을 텍스트로 입력<br/>
                  예: "Camera slowly zooms in on the face"
                </p>
              </li>
              <li className="font-semibold">
                생성하기
                <p className="font-normal mt-2 ml-6">
                  Generate 클릭하여 영상 생성
                </p>
              </li>
            </ol>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">💡 활용 아이디어</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>옛날 가족 사진을 움직이게 만들기</li>
              <li>그림이나 일러스트에 생명 불어넣기</li>
              <li>제품 사진을 역동적인 영상으로</li>
              <li>풍경 사진에 자연스러운 움직임 추가</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 실전 예제 */}
      <section id="examples" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">실전 예제</h2>

        <div className="space-y-8">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">예제 1: 우주 장면</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="font-mono text-sm text-gray-700">
                "A lone astronaut floating in space, Earth visible in the background, slow camera rotation around the astronaut, cinematic lighting from the sun, 4K quality, photorealistic"
              </p>
            </div>
            <p className="text-gray-600">
              <strong>팁:</strong> "cinematic", "4K", "photorealistic" 같은 키워드로 품질 향상
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">예제 2: 자연 풍경</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="font-mono text-sm text-gray-700">
                "Cherry blossoms gently falling in a Japanese garden, koi fish swimming in a pond, slow pan across the scene, soft spring sunlight filtering through trees, peaceful atmosphere"
              </p>
            </div>
            <p className="text-gray-600">
              <strong>팁:</strong> 분위기 단어("peaceful", "dramatic" 등)로 감성 조절
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">예제 3: 추상적 아트</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="font-mono text-sm text-gray-700">
                "Colorful liquid ink dispersing in water, vibrant purples and golds mixing together, macro shot, black background, slow motion effect, abstract art style"
              </p>
            </div>
            <p className="text-gray-600">
              <strong>팁:</strong> "macro shot", "slow motion" 등으로 촬영 스타일 지정
            </p>
          </div>
        </div>
      </section>

      {/* 다음 단계 */}
      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">Runway를 마스터했다면?</h3>

          <div className="space-y-4 mb-6">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">🎬 다른 Runway 기능 탐색</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Motion Brush: 이미지 특정 부분만 움직이기</li>
                <li>Expand Video: 영상 프레임 확장</li>
                <li>Video to Video: 영상 스타일 변경</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">🔗 다른 툴과 조합</h4>
              <p className="text-gray-600">
                Runway로 생성한 영상을 CapCut에서 편집하여 완성도 높이기
              </p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h4 className="font-bold mb-3">학습 자료</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>
                <a href="https://runwayml.com/ai-magic-tools/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Runway 공식 튜토리얼
                </a>
              </li>
              <li>Discord 커뮤니티에서 다른 사용자 프롬프트 참고</li>
              <li>YouTube "Runway Gen-3 tutorial" 검색</li>
            </ul>
          </div>
        </div>
      </section>
    </GuideLayout>
  );
};

export default RunwayGuide;
