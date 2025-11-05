import GuideLayout from '../../components/guide/GuideLayout';
import { toolsData } from '../../data/toolsData';

const HeyGenGuide = () => {
  const tool = toolsData.find(t => t.id === 'heygen');
  const toolIndex = toolsData.findIndex(t => t.id === 'heygen');
  const prevGuide = toolIndex > 0 ? toolsData[toolIndex - 1] : null;
  const nextGuide = toolIndex < toolsData.length - 1 ? toolsData[toolIndex + 1] : null;

  const sections = [
    { id: 'intro', title: '툴 소개' },
    { id: 'getting-started', title: '시작하기' },
    { id: 'create-avatar', title: '아바타 만들기' },
    { id: 'video-creation', title: '영상 제작' },
    { id: 'tips', title: '팁과 활용법' },
    { id: 'next-steps', title: '다음 단계' }
  ];

  return (
    <GuideLayout tool={tool} sections={sections} prevGuide={prevGuide} nextGuide={nextGuide}>
      <section id="intro" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">HeyGen이란?</h2>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          HeyGen은 내 사진만으로 <strong>말하는 AI 아바타</strong>를 만들 수 있는 툴입니다.
          프레젠테이션, 교육 영상, 마케팅 콘텐츠를 사람이 직접 촬영하지 않고도 제작할 수 있습니다.
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-green-800">장점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 사진 1장으로 아바타 생성</li>
              <li>✓ 자연스러운 립싱크</li>
              <li>✓ 40개 이상 언어 지원</li>
              <li>✓ 간편한 영상 편집</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-3 text-yellow-800">단점</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• 무료 크레딧 제한적</li>
              <li>• 유료 플랜 가격 높음</li>
              <li>• 완벽한 자연스러움은 어려움</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="getting-started" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">시작하기</h2>
        <div className="space-y-6">
          <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
            <li>
              <a href="https://www.heygen.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                HeyGen 웹사이트
              </a> 접속
            </li>
            <li>"Sign up" 클릭하여 계정 생성</li>
            <li>무료 크레딧 1분 제공</li>
          </ol>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">💰 가격</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Free:</strong> 1분 크레딧</li>
              <li><strong>Creator:</strong> $24/월 - 15분/월</li>
              <li><strong>Business:</strong> $72/월 - 90분/월</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="create-avatar" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">아바타 만들기</h2>
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-semibold mb-4">커스텀 아바타 생성</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
              <li>대시보드에서 "Instant Avatar" 클릭</li>
              <li>정면 사진 업로드 (밝은 배경, 명확한 얼굴)</li>
              <li>동의 체크박스 확인</li>
              <li>생성 완료 (약 5-10분 소요)</li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold mb-3">📸 좋은 사진 팁</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>정면을 바라보는 사진</li>
              <li>밝은 조명</li>
              <li>단색 배경</li>
              <li>어깨까지 포함</li>
              <li>선글라스나 모자 착용 금지</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="video-creation" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">영상 제작하기</h2>
        <ol className="list-decimal list-inside space-y-4 text-gray-700 ml-4">
          <li className="font-semibold">
            "Create Video" 클릭
            <p className="font-normal mt-2 ml-6">템플릿 선택 또는 빈 캔버스 시작</p>
          </li>
          <li className="font-semibold">
            아바타 선택
            <p className="font-normal mt-2 ml-6">내가 만든 아바타 또는 기본 제공 아바타</p>
          </li>
          <li className="font-semibold">
            스크립트 입력
            <p className="font-normal mt-2 ml-6">아바타가 말할 내용을 텍스트로 입력</p>
          </li>
          <li className="font-semibold">
            음성 및 언어 설정
            <p className="font-normal mt-2 ml-6">한국어 포함 40개 언어 지원</p>
          </li>
          <li className="font-semibold">
            배경 및 음악 추가 (선택)
          </li>
          <li className="font-semibold">
            "Generate" 클릭하여 영상 생성
          </li>
        </ol>
      </section>

      <section id="tips" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">팁과 활용법</h2>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🎯 활용 사례</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>교육 강의 영상</li>
              <li>제품 소개 프레젠테이션</li>
              <li>뉴스 앵커 스타일 콘텐츠</li>
              <li>다국어 마케팅 영상</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">💡 효과적인 스크립트 작성</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>간결하고 명확하게</li>
              <li>자연스러운 말투 사용</li>
              <li>쉼표로 호흡 조절</li>
              <li>강조할 단어는 대문자</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="next-steps" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">다음 단계</h2>
        <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-8 rounded-lg">
          <p className="text-lg mb-4">
            HeyGen으로 만든 영상을 CapCut에서 편집하여 더욱 완성도 높은 콘텐츠를 만들어보세요!
          </p>
          <div className="bg-white p-4 rounded">
            <h4 className="font-bold mb-2">학습 자료</h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>
                <a href="https://help.heygen.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  HeyGen 헬프 센터
                </a>
              </li>
              <li>YouTube에서 "HeyGen tutorial" 검색</li>
            </ul>
          </div>
        </div>
      </section>
    </GuideLayout>
  );
};

export default HeyGenGuide;
