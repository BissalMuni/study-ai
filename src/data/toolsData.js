// 이미지 생성 AI
export const imageAITools = [
  {
    id: 'midjourney',
    name: 'Midjourney',
    badge: '최고 품질',
    badgeColor: 'bg-purple-600',
    rating: 5,
    description: '텍스트로 초현실적 이미지 생성',
    features: [
      '최고 수준의 이미지 품질',
      '예술적이고 창의적인 결과',
      '디스코드 커뮤니티',
      '버전별 스타일 선택'
    ],
    website: 'https://www.midjourney.com',
    category: 'image',
    pricing: {
      free: false,
      freePlan: '무료 체험 종료',
      paidPlan: 'Basic: $10/월'
    }
  },
  {
    id: 'dalle',
    name: 'DALL-E 3',
    badge: '정확한',
    badgeColor: 'bg-green-600',
    rating: 5,
    description: 'ChatGPT로 쉽게 이미지 생성',
    features: [
      'ChatGPT 통합',
      '프롬프트 이해도 최고',
      '안전한 콘텐츠',
      '상업적 사용 가능'
    ],
    website: 'https://openai.com/dall-e-3',
    category: 'image',
    pricing: {
      free: false,
      freePlan: 'ChatGPT Plus 필요',
      paidPlan: 'ChatGPT Plus: $20/월'
    }
  },
  {
    id: 'leonardo',
    name: 'Leonardo.ai',
    badge: '게임/일러스트',
    badgeColor: 'bg-orange-500',
    rating: 4,
    description: '게임 아트와 일러스트 특화',
    features: [
      '매일 무료 크레딧',
      '다양한 스타일 모델',
      'AI 캔버스 편집',
      '3D 텍스처 생성'
    ],
    website: 'https://leonardo.ai',
    category: 'image',
    pricing: {
      free: true,
      freePlan: '매일 150 크레딧',
      paidPlan: 'Apprentice: $12/월'
    }
  },
  {
    id: 'stable-diffusion',
    name: 'Stable Diffusion',
    badge: '오픈소스',
    badgeColor: 'bg-blue-600',
    rating: 4,
    description: '무료 오픈소스 이미지 생성',
    features: [
      '완전 무료',
      '로컬 설치 가능',
      '무제한 생성',
      '커스텀 모델 학습'
    ],
    website: 'https://stability.ai',
    category: 'image',
    pricing: {
      free: true,
      freePlan: '완전 무료 (로컬)',
      paidPlan: 'DreamStudio: $10 크레딧'
    }
  }
];

// 영상 생성 AI
export const videoAITools = [
  {
    id: 'runway',
    name: 'Runway Gen-3',
    badge: '최고급',
    badgeColor: 'bg-purple-500',
    rating: 5,
    description: '텍스트/이미지로 고품질 영상 생성',
    features: [
      'Gen-3 Alpha 최신 모델',
      '이미지-투-비디오',
      '영화급 품질',
      '무료 크레딧 제공'
    ],
    website: 'https://runwayml.com',
    category: 'video',
    pricing: {
      free: true,
      freePlan: '무료 크레딧 제공',
      paidPlan: 'Standard: $12/월'
    }
  },
  {
    id: 'pika',
    name: 'Pika Labs',
    badge: '빠른',
    badgeColor: 'bg-pink-500',
    rating: 4,
    description: '빠르고 재미있는 영상 생성',
    features: [
      '빠른 생성 속도',
      '이미지 애니메이션',
      '영역별 편집 가능',
      '디스코드 커뮤니티'
    ],
    website: 'https://pika.art',
    category: 'video',
    pricing: {
      free: true,
      freePlan: '무료 크레딧 제공',
      paidPlan: 'Standard: $8/월'
    }
  },
  {
    id: 'luma',
    name: 'Luma Dream Machine',
    badge: '자연스러운',
    badgeColor: 'bg-cyan-500',
    rating: 4,
    description: '부드러운 움직임의 영상',
    features: [
      '자연스러운 모션',
      '고속 생성',
      '간단한 UI',
      '무료 사용 가능'
    ],
    website: 'https://lumalabs.ai',
    category: 'video',
    pricing: {
      free: true,
      freePlan: '매월 30 크레딧',
      paidPlan: 'Standard: $30/월'
    }
  }
];

// AI 아바타 & 비디오
export const avatarAITools = [
  {
    id: 'heygen',
    name: 'HeyGen',
    badge: '인기',
    badgeColor: 'bg-yellow-500',
    rating: 5,
    description: 'AI 아바타로 쉽게 영상 제작',
    features: [
      '사진으로 아바타 생성',
      '자동 립싱크',
      '40+ 언어 지원',
      '템플릿 제공'
    ],
    website: 'https://www.heygen.com',
    category: 'avatar',
    pricing: {
      free: true,
      freePlan: '무료 크레딧 (1분)',
      paidPlan: 'Creator: $24/월'
    }
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    badge: '비즈니스',
    badgeColor: 'bg-indigo-600',
    rating: 4,
    description: '전문 AI 아바타 프레젠테이션',
    features: [
      '140+ 전문 아바타',
      '교육/기업 영상',
      '120개 언어',
      'PPT 변환'
    ],
    website: 'https://www.synthesia.io',
    category: 'avatar',
    pricing: {
      free: false,
      freePlan: '무료 체험',
      paidPlan: 'Starter: $22/월'
    }
  },
  {
    id: 'did',
    name: 'D-ID',
    badge: '쉬운',
    badgeColor: 'bg-teal-500',
    rating: 4,
    description: '사진을 말하는 영상으로',
    features: [
      '사진 1장으로 시작',
      '빠른 생성',
      '음성 복제 가능',
      'API 제공'
    ],
    website: 'https://www.d-id.com',
    category: 'avatar',
    pricing: {
      free: true,
      freePlan: '무료 크레딧',
      paidPlan: 'Lite: $5.9/월'
    }
  }
];

// 모든 툴 통합
export const toolsData = [
  ...imageAITools,
  ...videoAITools,
  ...avatarAITools
];

export const projectIdeas = [
  {
    id: 1,
    icon: '🎨',
    title: '상상 속 이미지 만들기',
    description: 'Midjourney로 "사이버펑크 도시의 고양이" 같은 이미지 생성',
    difficulty: 'easy',
    tool: 'midjourney'
  },
  {
    id: 2,
    icon: '🖼️',
    title: '내 아이디어를 그림으로',
    description: 'DALL-E로 머릿속 상상을 정확하게 이미지화',
    difficulty: 'easy',
    tool: 'dalle'
  },
  {
    id: 3,
    icon: '🚀',
    title: 'AI 영상 만들기',
    description: 'Runway로 "우주를 여행하는 우주선" 영상 생성',
    difficulty: 'medium',
    tool: 'runway'
  },
  {
    id: 4,
    icon: '📸',
    title: '사진을 영상으로',
    description: 'Pika Labs로 사진에 생명 불어넣기',
    difficulty: 'medium',
    tool: 'pika'
  },
  {
    id: 5,
    icon: '🎬',
    title: 'AI 아바타 영상',
    description: 'HeyGen으로 내 사진이 말하는 영상 만들기',
    difficulty: 'easy',
    tool: 'heygen'
  },
  {
    id: 6,
    icon: '🎮',
    title: '게임 아트 제작',
    description: 'Leonardo.ai로 판타지 캐릭터와 배경 생성',
    difficulty: 'medium',
    tool: 'leonardo'
  }
];

export const tips = [
  {
    icon: '💡',
    title: '프롬프트가 핵심',
    description: '좋은 결과는 좋은 프롬프트에서 나옵니다. 구체적으로 설명하세요'
  },
  {
    icon: '🎯',
    title: '간단한 것부터',
    description: '복잡한 장면보다 단순한 이미지/영상부터 시작하세요'
  },
  {
    icon: '🔄',
    title: '반복 생성',
    description: '마음에 들 때까지 여러 번 생성해보세요. AI도 매번 다른 결과를 만듭니다'
  },
  {
    icon: '🌟',
    title: '커뮤니티 활용',
    description: '다른 사람들의 프롬프트와 작품을 참고하면 빠르게 배울 수 있습니다'
  }
];

export const startSteps = [
  {
    number: 1,
    title: 'Leonardo.ai로 시작',
    description: '매일 무료 크레딧으로 이미지 생성 경험하기',
    tool: 'leonardo'
  },
  {
    number: 2,
    title: 'Runway로 영상 도전',
    description: '무료 크레딧으로 텍스트-투-비디오 만들어보기',
    tool: 'runway'
  },
  {
    number: 3,
    title: 'HeyGen으로 완성',
    description: '내 사진으로 말하는 AI 아바타 영상 제작',
    tool: 'heygen'
  }
];
