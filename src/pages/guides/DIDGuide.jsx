import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const DIDGuide = () => {
  const tool = toolsData.find(t => t.id === 'did');
  const toolIndex = toolsData.findIndex(t => t.id === 'did');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'create-video', title: '영상 만들기' },
    { id: 'examples', title: '실전 예제' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      {/* 툴 소개 */}
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">D-ID란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          D-ID는 <strong>사진 한 장으로 말하는 영상</strong>을 만드는 가장 쉬운 AI 도구입니다.
          복잡한 설정 없이 빠르게 아바타 영상을 생성할 수 있습니다.
        </p>

        <div className="bg-teal-50 border-l-4 border-teal-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>빠르게 말하는 영상을 만들고 싶은 초보자</li>
            <li>교육 콘텐츠를 쉽게 제작하고 싶은 강사</li>
            <li>소셜 미디어 콘텐츠 제작자</li>
            <li>저렴한 가격으로 많이 만들고 싶은 사람</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 매우 간단한 인터페이스</li>
              <li>✓ 빠른 생성 속도</li>
              <li>✓ 무료 크레딧 제공</li>
              <li>✓ 합리적인 가격 ($5.9/월)</li>
              <li>✓ API 제공</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">주의사항</h3>
            <ul className="space-y-2 text-gray-700">
              <li>⚠ HeyGen보다 품질 낮음</li>
              <li>⚠ 아바타 커스터마이징 제한적</li>
              <li>⚠ 배경 옵션 적음</li>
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
              <li>d-id.com 접속</li>
              <li>Try for Free 클릭</li>
              <li>이메일 또는 Google 계정으로 가입</li>
              <li>무료 크레딧으로 체험!</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">2단계: Studio 접속</h3>
            <p className="text-gray-700 mb-3">
              로그인 후 Create Video 버튼을 클릭하여 스튜디오로 이동합니다.
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="font-bold mb-2">요금제</p>
            <ul className="text-gray-700 space-y-1 text-sm">
              <li>• Free: 무료 크레딧 (체험용)</li>
              <li>• Lite: $5.9/월 - 10분 영상/월</li>
              <li>• Pro: $29/월 - 50분 영상/월</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 영상 만들기 */}
      <section id="create-video" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">영상 만들기</h2>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">방법 1: 기본 아바타 사용</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>
                <strong>아바타 선택:</strong> 제공되는 수십 개의 기본 아바타 중 선택
              </li>
              <li>
                <strong>스크립트 입력:</strong> 말할 내용을 텍스트로 입력
              </li>
              <li>
                <strong>음성 선택:</strong> 언어와 음성 스타일 선택
              </li>
              <li>
                <strong>생성:</strong> Generate 버튼 클릭
              </li>
            </ol>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">방법 2: 내 사진 사용</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>
                <strong>사진 업로드:</strong> 정면을 보는 얼굴 사진 준비 (JPG, PNG)
              </li>
              <li>
                <strong>사진 요구사항:</strong>
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1 text-sm">
                  <li>정면을 바라보는 얼굴</li>
                  <li>밝은 조명</li>
                  <li>선글라스나 가림막 없음</li>
                  <li>고해상도 권장</li>
                </ul>
              </li>
              <li>
                <strong>스크립트와 음성:</strong> 말할 내용과 음성 선택
              </li>
              <li>
                <strong>생성:</strong> Create 버튼 클릭
              </li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">음성 옵션</h3>
            <div className="space-y-3 text-gray-700">
              <div>
                <p className="font-bold">텍스트-투-스피치 (TTS):</p>
                <p className="text-sm">AI 음성으로 자동 생성 - 40+ 언어 지원</p>
              </div>
              <div>
                <p className="font-bold">오디오 업로드:</p>
                <p className="text-sm">내 목소리를 녹음하여 업로드 가능</p>
              </div>
              <div>
                <p className="font-bold">음성 복제 (Voice Cloning):</p>
                <p className="text-sm">Pro 플랜에서 내 목소리 복제 가능</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 실전 예제 */}
      <section id="examples" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">실전 예제</h2>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 1: 교육 영상</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>사용 목적:</strong> 온라인 강의 인트로</p>
              <p className="text-sm mb-2"><strong>아바타:</strong> 전문적인 정장 차림 아바타</p>
              <p className="text-sm mb-2"><strong>스크립트:</strong></p>
              <p className="text-sm bg-gray-50 p-3 rounded">
                "안녕하세요, 여러분! 오늘 강의에서는 AI의 기초 개념에 대해 배워보겠습니다.
                복잡하게 느껴질 수 있지만, 차근차근 쉽게 설명해드릴게요."
              </p>
            </div>
            <p className="text-gray-700">
              결과: 온라인 강의에 사용할 수 있는 전문적인 인트로 영상
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 2: 제품 소개</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>사용 목적:</strong> 제품 홍보 영상</p>
              <p className="text-sm mb-2"><strong>방법:</strong> 회사 대표 사진 사용</p>
              <p className="text-sm mb-2"><strong>스크립트:</strong></p>
              <p className="text-sm bg-gray-50 p-3 rounded">
                "새로운 앱을 소개합니다. 이 앱은 일상을 더 편리하게 만들어줍니다.
                지금 다운로드하고 무료로 체험해보세요!"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 소셜 미디어용 제품 소개 영상
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 3: 재미있는 콘텐츠</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>사용 목적:</strong> 소셜 미디어 밈</p>
              <p className="text-sm mb-2"><strong>방법:</strong> 유명 인물 또는 캐릭터 이미지</p>
              <p className="text-sm mb-2"><strong>스크립트:</strong></p>
              <p className="text-sm bg-gray-50 p-3 rounded">
                "저도 이제 AI로 말할 수 있게 됐어요. 신기하지 않나요?
                여러분도 해보세요!"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 재미있는 소셜 미디어 콘텐츠
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 4: 다국어 영상</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2"><strong>사용 목적:</strong> 글로벌 마케팅</p>
              <p className="text-sm mb-2"><strong>방법:</strong> 같은 아바타, 다른 언어</p>
              <p className="text-sm mb-2"><strong>활용:</strong></p>
              <p className="text-sm bg-gray-50 p-3 rounded">
                한국어, 영어, 일본어 버전을 각각 만들어서
                다양한 시장에 동일한 메시지 전달
              </p>
            </div>
            <p className="text-gray-700">
              결과: 여러 언어로 제작된 마케팅 영상 세트
            </p>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6">
          <p className="font-bold mb-2">팁: 더 자연스러운 영상 만들기</p>
          <ul className="text-gray-700 space-y-1 text-sm">
            <li>• 문장 중간에 쉼표를 넣으면 자연스러운 호흡</li>
            <li>• 느낌표와 물음표로 억양 조절</li>
            <li>• 긴 스크립트는 여러 영상으로 나누기</li>
          </ul>
        </div>
      </section>

      {/* 다음 단계 */}
      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-teal-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">더 배우기</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 다양한 아바타 실험</li>
              <li>✓ 음성 복제 기능 활용</li>
              <li>✓ API로 자동화 구현</li>
              <li>✓ 시리즈 콘텐츠 제작</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">다른 도구 비교</h3>
            <ul className="space-y-2 text-gray-700">
              <li>→ HeyGen: 더 고품질, 비싼 가격</li>
              <li>→ Synthesia: 비즈니스 특화</li>
              <li>→ D-ID: 빠르고 저렴 (현재 툴)</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-teal-500 to-blue-500 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">시작할 준비되셨나요?</h3>
          <p className="mb-6">D-ID로 간단하게 말하는 영상을 만들어보세요</p>
          <a
            href={tool?.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-teal-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            D-ID 시작하기 →
          </a>
        </div>
      </section>
    </GuideLayout>
  );
};

export default DIDGuide;
