import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const SynthesiaGuide = () => {
  const tool = toolsData.find(t => t.id === 'synthesia');
  const toolIndex = toolsData.findIndex(t => t.id === 'synthesia');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'usage', title: '사용법' },
    { id: 'use-cases', title: '활용 사례' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Synthesia란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Synthesia는 전문 AI 아바타를 활용한 <strong>비즈니스 영상 제작 플랫폼</strong>입니다.
          교육, 마케팅, 기업 커뮤니케이션용 프레젠테이션 영상을 쉽게 만들 수 있습니다.
        </p>

        <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 my-6">
          <h3 className="font-bold text-lg mb-2">누구에게 좋은가요?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>기업 교육 담당자</li>
            <li>마케팅 팀</li>
            <li>온라인 강의 제작자</li>
            <li>글로벌 커뮤니케이션이 필요한 비즈니스</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 140개 이상 전문 아바타</li>
              <li>✓ 120개 언어 지원</li>
              <li>✓ 기업용 기능 풍부</li>
              <li>✓ 높은 품질</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">단점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• 무료 플랜 없음</li>
              <li>• 가격이 높은 편</li>
              <li>• 개인 사용자보다 기업 중심</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>

        <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4 mb-6">
          <li>
            <a href="https://www.synthesia.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Synthesia.io
            </a> 웹사이트 접속
          </li>
          <li>"Get started free" 클릭</li>
          <li>무료 체험 영상 생성 가능 (1개)</li>
        </ol>

        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-3">💰 가격</h3>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Starter:</strong> $22/월 - 10분/월</li>
            <li><strong>Creator:</strong> $67/월 - 30분/월</li>
            <li><strong>Enterprise:</strong> 커스텀 가격</li>
          </ul>
          <p className="text-sm text-gray-600 mt-3">
            💡 무료 데모 영상 1개 제작 가능
          </p>
        </div>
      </section>

      <section id="usage" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">사용법</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-semibold mb-4">영상 제작 프로세스</h3>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 ml-4">
              <li className="font-semibold">
                템플릿 또는 빈 화면 선택
                <p className="font-normal mt-2 ml-6">다양한 비즈니스 템플릿 제공</p>
              </li>
              <li className="font-semibold">
                AI 아바타 선택
                <p className="font-normal mt-2 ml-6">140개 이상의 다양한 아바타</p>
              </li>
              <li className="font-semibold">
                스크립트 입력
                <p className="font-normal mt-2 ml-6">아바타가 말할 내용 작성</p>
              </li>
              <li className="font-semibold">
                언어 및 음성 선택
                <p className="font-normal mt-2 ml-6">한국어 포함 120개 언어</p>
              </li>
              <li className="font-semibold">
                슬라이드 추가 및 편집
                <p className="font-normal mt-2 ml-6">텍스트, 이미지, 그래프 등 추가</p>
              </li>
              <li className="font-semibold">
                "Generate" 클릭하여 영상 생성
              </li>
            </ol>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">💼 주요 기능</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>슬라이드 기반 프레젠테이션</li>
              <li>화면 녹화 추가</li>
              <li>배경 음악</li>
              <li>브랜딩 커스터마이징</li>
              <li>팀 협업 기능</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="use-cases" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">활용 사례</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">📚 교육 콘텐츠</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>온라인 강의</li>
              <li>직원 교육 영상</li>
              <li>제품 사용법 가이드</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">📢 마케팅</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>제품 소개 영상</li>
              <li>다국어 마케팅 캠페인</li>
              <li>소셜 미디어 콘텐츠</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">💼 기업 커뮤니케이션</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>CEO 메시지</li>
              <li>분기별 리포트</li>
              <li>내부 공지사항</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3">🌍 다국어 확장</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>글로벌 교육 자료</li>
              <li>다국어 고객 지원</li>
              <li>해외 마케팅</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>

        <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-8 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">비즈니스 영상 마스터하기</h3>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">📖 학습 자료</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>
                  <a href="https://help.synthesia.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Synthesia 헬프 센터
                  </a>
                </li>
                <li>Synthesia YouTube 채널</li>
                <li>기업 사례 연구</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">💡 팁</h4>
              <p className="text-gray-600">
                개인 사용자라면 HeyGen이 더 적합할 수 있습니다.
                Synthesia는 기업 및 팀 단위 사용에 최적화되어 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </GuideLayout>
  );
};

export default SynthesiaGuide;
