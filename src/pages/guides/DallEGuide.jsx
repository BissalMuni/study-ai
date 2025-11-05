import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const DallEGuide = () => {
  const tool = toolsData.find(t => t.id === 'dalle');
  const toolIndex = toolsData.findIndex(t => t.id === 'dalle');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'prompts', title: '프롬프트 작성법' },
    { id: 'examples', title: '실전 예제' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      {/* 툴 소개 */}
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">DALL-E 3란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          DALL-E 3는 OpenAI가 만든 <strong>가장 정확한 AI 이미지 생성 도구</strong>입니다.
          ChatGPT에 통합되어 있어 대화하듯 쉽게 이미지를 만들 수 있습니다.
        </p>

        <div className="bg-green-50 border-l-4 border-green-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>정확한 이미지가 필요한 마케터와 콘텐츠 제작자</li>
            <li>ChatGPT를 이미 사용하고 있는 사람</li>
            <li>복잡한 프롬프트 작성이 어려운 초보자</li>
            <li>상업적으로 사용 가능한 이미지가 필요한 사람</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ ChatGPT와 완벽한 통합</li>
              <li>✓ 프롬프트 이해도 최고</li>
              <li>✓ 안전하고 윤리적</li>
              <li>✓ 상업적 사용 가능</li>
              <li>✓ 텍스트 렌더링 우수</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">주의사항</h3>
            <ul className="space-y-2 text-gray-700">
              <li>⚠ ChatGPT Plus 구독 필요 ($20/월)</li>
              <li>⚠ 예술적 스타일은 Midjourney보다 약함</li>
              <li>⚠ 생성 횟수 제한 있음</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 시작하기 */}
      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">1단계: ChatGPT Plus 구독</h3>
            <p className="text-gray-700 mb-3">
              DALL-E 3를 사용하려면 ChatGPT Plus 구독이 필요합니다.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>chat.openai.com 접속</li>
              <li>계정 생성 또는 로그인</li>
              <li>Plus 구독 ($20/월)</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4">2단계: DALL-E 3 모델 선택</h3>
            <p className="text-gray-700 mb-3">
              ChatGPT 인터페이스에서 GPT-4 모델을 선택합니다.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>상단의 모델 선택에서 "GPT-4" 클릭</li>
              <li>이미지 생성 요청 시 자동으로 DALL-E 3 활성화</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="font-bold mb-2">빠른 시작 팁</p>
            <p className="text-gray-700">
              ChatGPT에게 "사이버펑크 고양이 이미지 만들어줘"라고 말하면 바로 시작됩니다!
            </p>
          </div>
        </div>
      </section>

      {/* 프롬프트 작성법 */}
      <section id="prompts" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">프롬프트 작성법</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-4">DALL-E의 장점: 자연어 이해</h3>
            <p className="text-gray-700 mb-4">
              DALL-E 3는 자연스러운 한국어/영어 문장을 정확하게 이해합니다.
              특별한 키워드 없이도 대화하듯 설명하면 됩니다.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">간단한 요청 예시</h3>
            <div className="space-y-3">
              <div className="bg-white border border-gray-200 p-4 rounded-lg">
                <p className="font-mono text-sm text-gray-800">
                  "귀여운 강아지가 우주복을 입고 달 위를 걷는 이미지를 만들어줘"
                </p>
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-lg">
                <p className="font-mono text-sm text-gray-800">
                  "미래도시의 야경, 네온사인이 빛나는 고층빌딩, 비 오는 밤 분위기"
                </p>
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-lg">
                <p className="font-mono text-sm text-gray-800">
                  "책을 읽는 로봇, 도서관 배경, 따뜻한 조명, 수채화 스타일"
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">ChatGPT 활용하기</h3>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
              <p className="font-bold mb-3">대화로 프롬프트 개선하기</p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">You: "고양이 이미지 만들어줘"</p>
                <p className="text-gray-700">ChatGPT: "어떤 스타일의 고양이를 원하시나요?"</p>
                <p className="text-gray-700">You: "사이버펑크 스타일로, 네온 조명 배경으로"</p>
                <p className="text-gray-700">ChatGPT: [프롬프트를 자동으로 개선하여 이미지 생성]</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">텍스트 포함하기</h3>
            <p className="text-gray-700 mb-3">
              DALL-E 3는 이미지 안에 텍스트를 정확하게 넣을 수 있습니다!
            </p>
            <div className="bg-white border border-gray-200 p-4 rounded-lg">
              <p className="font-mono text-sm text-gray-800">
                "카페 간판 디자인, 'Coffee House'라는 텍스트 포함, 빈티지 스타일"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 실전 예제 */}
      <section id="examples" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">실전 예제</h2>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 1: 블로그 썸네일</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2 font-bold">요청:</p>
              <p className="text-sm text-gray-800">
                "AI 기술을 설명하는 블로그 썸네일 이미지. 노트북과 AI 아이콘,
                파란색과 보라색 그라데이션 배경, 'AI Guide'라는 텍스트 포함,
                깔끔한 현대적 디자인"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 블로그에 바로 사용 가능한 전문적인 썸네일
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 2: 소셜 미디어 포스트</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2 font-bold">요청:</p>
              <p className="text-sm text-gray-800">
                "인스타그램용 동기부여 이미지. 산 정상에서 일출을 보는 사람의 실루엣,
                'Never Give Up'이라는 텍스트, 감성적인 분위기, 정사각형 비율"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 소셜 미디어에 적합한 감성적 이미지
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 3: 교육 자료</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2 font-bold">요청:</p>
              <p className="text-sm text-gray-800">
                "태양계 행성들을 설명하는 교육용 일러스트. 8개 행성이 궤도를 따라 배치,
                각 행성에 이름 라벨, 밝고 친근한 색상, 어린이 친화적 스타일"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 교육 자료로 활용 가능한 이해하기 쉬운 다이어그램
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">예제 4: 로고 디자인</h3>
            <div className="bg-white p-4 rounded mb-3">
              <p className="text-sm mb-2 font-bold">요청:</p>
              <p className="text-sm text-gray-800">
                "테크 스타트업 로고 디자인. 간결한 기하학적 형태,
                파란색과 초록색 조합, 'TechFlow'라는 회사명 포함,
                미니멀하고 현대적인 스타일, 흰 배경"
              </p>
            </div>
            <p className="text-gray-700">
              결과: 전문적인 로고 시안
            </p>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6">
          <p className="font-bold mb-2">ChatGPT 활용 팁</p>
          <p className="text-gray-700 mb-2">
            마음에 안 들면 "조금 더 밝게 만들어줘" 또는 "배경을 바꿔줘" 같은
            수정 요청도 가능합니다. ChatGPT가 이전 대화를 기억하고 개선해줍니다!
          </p>
        </div>
      </section>

      {/* 다음 단계 */}
      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">더 배우기</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 다양한 스타일 키워드 실험</li>
              <li>✓ 이미지 편집 요청 연습</li>
              <li>✓ 시리즈 이미지 만들기</li>
              <li>✓ 상업적 용도로 활용</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">다른 도구 탐색</h3>
            <ul className="space-y-2 text-gray-700">
              <li>→ Midjourney: 더 예술적인 이미지</li>
              <li>→ Leonardo.ai: 게임 아트 제작</li>
              <li>→ Runway: 이미지를 영상으로</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-500 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">시작할 준비되셨나요?</h3>
          <p className="mb-6">DALL-E 3로 정확한 이미지를 만들어보세요</p>
          <a
            href={tool?.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            ChatGPT Plus 시작하기 →
          </a>
        </div>
      </section>
    </GuideLayout>
  );
};

export default DallEGuide;
