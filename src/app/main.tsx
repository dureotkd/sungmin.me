"use client";

import { motion } from "framer-motion";

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.4 }, // 순차적으로 실행
  }),
};

const listContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    // ⏳ 1.2초 후 실행 & 리스트 아이템은 0.3초 간격으로 실행
    transition: { delay: 1.2, delayChildren: 1.2, staggerChildren: 0.3 },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Main() {
  const projects = [
    {
      title: "Tesdrive for Tesla",
      link: "https://apps.apple.com/kr/app/tesdrive-for-tesla/id6812965166",
      descriptions: [
        "장XX 개발자와 Tesla 차량용 주행 대시보드·내비게이션 앱 공동 개발",
        "개발 당시 최신 버전의 React Native로 iOS 앱 구현 및 Tesla API 연동",
      ],
      languages: ["React Native", "Tesla API"],
    },
    {
      title: "삼성전자 SOAR 보안 운영 솔루션",
      descriptions: [
        "임직원 계정 유출 관리 및 보안 업무 자동화 솔루션 개발",
        "Knox Email, VirusTotal, Google GTI, S2W 연동을 통한 보안 업무 자동화",
        "보안 운영자가 작성한 SPL 쿼리를 Splunk에서 실행하고 결과 데이터를 처리하는 Python 백엔드 개발",
        "React 기반 관리자 사이트 개발·운영 및 보안 관제 그래프·시스템 알림 기능 구현",
      ],
      languages: ["React", "Python", "Linux", "Docker", "FortiSOAR"],
    },
    {
      title: "제이엠테크 경영관리 ERP",
      link: "https://www.jmtech.asia",
      descriptions: [
        "경영관리 ERP 프로젝트를 직접 수주하고 개발",
        "견적서 관리 및 웹 엑셀 기능 구현",
        "전자세금계산서 처리를 위한 국세청 홈택스 연동",
      ],
      languages: ["웹 엑셀", "홈택스 연동"],
    },
    {
      title: "(주)예준산업 건물관리 운영 플랫폼",
      link: "https://www.otstrust.com",
      descriptions: [
        "RS-485 기반 Modbus 통신으로 건물 설비와 운영 플랫폼 연동",
        "라즈베리파이와 LoRaWAN 무선 통신을 활용한 IoT 연동",
        "온·습도 센서와 수위 센서 연동 범위 확장 중",
      ],
      languages: ["IoT", "RS-485", "Modbus", "Raspberry Pi", "LoRaWAN"],
    },
    {
      title: "남산 호텔 객실 관리 ERP",
      link: "https://air-front-black.vercel.app/?room=301",
      descriptions: [
        "Next.js와 MongoDB를 활용한 호텔 객실 관리 ERP 개발",
        "Node.js 기반 백엔드 구현",
      ],
      languages: ["Next.js", "MongoDB", "Node.js"],
    },
    {
      title: "Gamemarket (외주 프로젝트)",
      link: "https://gamemarket.kr",
      descriptions: [
        "DAU 1,500명 이상 및 월 거래대금 10억 원 규모의 시스템 개발 및 관리",
        "이노페이 결제 모듈 연동",
        "NICE 개인정보 모듈 연동",
        "Socket.io 기반 실시간 채팅 시스템 구축",
      ],
      languages: ["PHP", "Node.js", "Jquery", "AWS Lightsail"],
    },
    {
      title: "Programmers",
      link: "https://exam-six-cyan.vercel.app",
      descriptions: [
        "Prototype 상속을 활용한 정답 검토 시스템 구현",
        "tailwind를 활용한 반응형 웹 개발",
      ],
      languages: ["React", "Node.js", "Javascript"],
    },
    {
      title: "League of Legends 밴픽 시뮬레이션",
      link: "https://lolban.vercel.app",
      descriptions: [
        "MVC 아키텍처 개발",
        "Socket.io를 활용한 양방향 통신 이벤트 개발",
      ],
      languages: ["React", "Node.js", "Javascript"],
    },
    {
      title: "3D Lion Portfolio (외주 프로젝트)",
      link: "https://www.itsmeiris.com",
      descriptions: [
        "Three.js를 활용한 3D 애니메이션 개발",
        "tailwind를 활용한 반응형 웹 개발",
        "Pure PHP + Maria DB를 활용한 백엔드 개발",
      ],
      languages: ["Three.js", "Node.js", "Javascript"],
    },
    {
      title: "정보공유 커뮤니티 (외주 프로젝트)",
      link: "https://infoverse.club",
      descriptions: [
        "Tailwind CSS를 활용한 반응형 웹 개발",
        "Next.js 프레임워크와 MariaDB 기반의 백엔드 개발",
        "next-intl을 활용한 다국어(i18n) 지원 구현",
        "Toss Payments 결제 모듈 연동",
        "게시글 작성/마크업, 댓글, 좋아요, 채팅 등 커뮤니티 핵심 기능 개발",
      ],
      languages: ["Next.js", "Tailwind CSS", "Javascript", "MariaDB"],
    },
    {
      title: "비드코칭연구소(주)",
      link: "https://www.okems.net",
      descriptions: [
        "연간 100만 건의 전자입찰 중 약 10만 건의 공동도급 체결을 지원하는 온라인 시스템 개발",
        "React 기반으로 사정률 분석 프로그램을 마이그레이션하여 시스템 최적화",
        "연간 1억 개의 입찰 참여업체 로그를 효과적으로 조회할 수 있도록 [인덱스 최적화, 파티셔닝, 풀텍스트 검색] 적용",
      ],
      languages: ["PHP", "Laravel", "Jquery", "Mysql", "React", "Rocky Linux"],
    },
    {
      title: "(주)터전",
      link: "https://www.terjeon.com/",
      descriptions: [
        "공사 참여를 위한 내역서 자동화 시스템 개발 (.BID 파일의 구조를 .ZIP 포맷으로 변환 후 내부 데이터를 파싱)",
        "PHP CI2 기반 시스템을 Laravel로 마이그레이션하여 보안 강화 및 PHP 버전 업그레이드",
      ],
      languages: ["PHP", "Laravel", "Mysql", "React", "Rocky Linux"],
    },
    {
      title: "모시헬스 커머스/쇼핑몰 (외주 프로젝트)",
      link: "https://www.mosihealth.com",
      descriptions: [
        "Tailwind CSS를 활용한 반응형 웹 개발",
        "CodeIgniter 2 프레임워크와 MariaDB를 활용한 백엔드 개발",
        "상품 관리, 결제, 회원 관리 등 전반적인 커머스 기능 구현",
      ],
      languages: ["PHP (CodeIgniter2)", "Tailwind CSS", "Javascript"],
    },
    {
      title: "사주 분석 (외주 프로젝트)",
      link: "https://www.saju.asia",
      descriptions: [
        "Tailwind CSS를 활용한 반응형 웹 개발",
        "Next.js 프레임워크와 MariaDB를 활용한 백엔드 개발",
      ],
      languages: ["PHP (CodeIgniter2)", "Tailwind CSS", "Next.js"],
    },
    {
      title: "부동산 매물 알리미 (작동 중단)",
      link: "https://www.areleme.com",
      descriptions: [
        "FSD 아키텍처 개발",
        "3Layer architecture(Controller -> Service Layer -> Data Access Layer)",
        "Promise.all 병렬 처리로 부동산 수집 속도 평균 2.5초 단축",
        "Bundle Analyzer 활용으로 번들 크기 30% 감소",
      ],
      languages: ["Next.js", "Node.js", "Jest", "Typescript"],
    },
    {
      title: "Ethicstem (외주 프로젝트)",
      link: "https://ethicstem.kr",
      descriptions: [
        "도메인 정책 수립 및 URL 표준화(canonical)",
        "미디어 쿼리를 활용한 반응형 웹 개발",
      ],
      languages: ["HTML", "CSS", "Javascript"],
    },
    {
      title: "모주지 - 선물 큐레이션 서비스",
      link: "https://disquiet.io/product/%EB%AA%A8%EC%A3%BC%EC%A7%80",
      descriptions: [
        "Android & IOS 배포",
        "무중단 업데이트를 위한 코드푸쉬 개발",
        "Google,Apple,카카오톡 로그인 구현",
        "Proguard를 통한 App Volumne 최적화",
      ],
      languages: ["React Native CLI", "Javascript"],
    },
  ];

  return (
    <div className="mb-md">
      <div className="font-merriweather">
        <motion.div initial="hidden" animate="visible" exit="hidden">
          <motion.h2
            className="italic text-2xl"
            variants={textVariants}
            custom={0}
          >
            “더 나은 세상을 만드는 아름다운 여정에 함께 기여하고 싶습니다.”
          </motion.h2>
          <motion.p
            className="mt-sm leading-7 text-silver800"
            variants={textVariants}
            custom={1}
          >
            저는 자바스크립트에 관심이 많습니다. 그리고 개발에 있어서, 심플한
            UI를 구상하고 직관적이며 간결한 코드를 작성하도록 하는
            “미니멀리즘”에 관심이 많습니다. 심플한 UI는 모든 유저가 손쉽게
            서비스에 사용 및 접근할 수 있게 하고, 직관적이며 간결한 코드는
            개발자 사이에서 협업을 수월하게 합니다. 실력 있는 개발자는, 잘
            갖춰진 기술을 바탕으로 복잡하고 어려운 것들을 누구나 이해할 수
            있도록 쉽게 풀어낼 수 있고, 커뮤니케이션에 능통하여 편안하고 원활한
            협업이 가능하게 하는 사람이라고 생각합니다. 이러한 개발자가 되기
            위해서 끊임없이 학습하고 노력하고 있습니다.
          </motion.p>
        </motion.div>
      </div>

      <article className="border-primary border-t mt-lg">
        {/* 리스트 컨테이너 애니메이션 */}
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={listContainerVariants}
        >
          <ul>
            {projects.map((item, index) => (
              <motion.li
                className="pt-lg pb-lg border-primary border-b"
                key={`project-${index}`}
                variants={listItemVariants}
              >
                <div className="flex flex-col">
                  <div>
                    <div className="md:inline-block md:mr-sm md:mb-0 mb-sm">
                      {item.link ? (
                        <a
                          className="text-xl hover:underline underline-offset-[6px]"
                          href={item.link}
                          target="_blank"
                        >
                          {item.title}
                        </a>
                      ) : (
                        <span className="text-xl">{item.title}</span>
                      )}
                    </div>
                    {item.languages.map((lang, _index) => (
                      <span
                        className="text-sm mr-sm bg-gray-800 pl-sm pr-sm pt-tiny pb-tiny border-primary"
                        key={`lang-${_index}`}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                  <div className="mt-sm">
                    {item.descriptions.map((des, key) => {
                      return (
                        <p className="mt-sm text-silver800" key={`des-${key}`}>
                          - {des}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </article>
    </div>
  );
}
