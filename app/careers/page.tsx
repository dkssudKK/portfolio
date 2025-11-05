"use client"

import { useState } from "react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null)

  const jobListings = [
    {
      title: "시니어 아트 디렉터",
      department: "크리에이티브",
      location: "뉴욕, NY",
      type: "정규직",
      description:
        "주요 브랜드 캠페인의 시각적 스토리텔링을 이끕니다. 비즈니스 결과를 이끄는 획기적인 시각적 컨셉을 개발하기 위해 크리에이티브 팀과 협력합니다.",
      requirements: [
        "광고 또는 브랜드 디자인 분야 5년 이상 경력",
        "수상 경력이 있는 크리에이티브 작업을 보여주는 포트폴리오",
        "Adobe Creative Suite 능숙",
        "크리에이티브 팀 리드 경험",
        "강력한 프레젠테이션 및 커뮤니케이션 능력",
      ],
      responsibilities: [
        "통합 캠페인을 위한 시각적 컨셉 개발",
        "모든 미디어 채널에서 아트 디렉션 주도",
        "카피라이터 및 전략가와 협업",
        "고객에게 크리에이티브 작업 프레젠테이션",
        "주니어 크리에이티브 인재 멘토링",
      ],
    },
    {
      title: "전략 기획자",
      department: "전략",
      location: "뉴욕, NY",
      type: "정규직",
      description:
        "가장 중요한 캠페인 뒤의 전략적 사고를 주도합니다. 소비자 인사이트를 발견하고 창의적 우수성을 알리는 전략적 프레임워크를 개발합니다.",
      requirements: [
        "전략 기획 또는 컨설팅 분야 3년 이상 경력",
        "강력한 분석 및 연구 능력",
        "소비자 인사이트 및 시장 조사 경험",
        "뛰어난 서면 및 구두 커뮤니케이션",
        "MBA 또는 동등한 경험 우대",
      ],
      responsibilities: [
        "크리에이티브 팀을 위한 전략 브리프 개발",
        "소비자 조사 및 경쟁 분석 수행",
        "고객에게 전략적 권장 사항 제시",
        "어카운트 및 크리에이티브 팀과 협업",
        "캠페인 성과 모니터링 및 전략 최적화",
      ],
    },
    {
      title: "디지털 마케팅 매니저",
      department: "디지털",
      location: "뉴욕, NY / 원격",
      type: "정규직",
      description:
        "모든 플랫폼에서 디지털 캠페인 실행을 주도합니다. 고객 포트폴리오를 위한 유료 미디어, 소셜 캠페인 및 성과 최적화를 관리합니다.",
      requirements: [
        "디지털 마케팅 또는 미디어 분야 4년 이상 경력",
        "Google Ads, Facebook Ads 및 프로그래매틱 플랫폼 경험",
        "강력한 분석 능력 및 데이터 기반 마인드셋",
        "마케팅 자동화 도구 지식",
        "$500K+ 예산 관리 경험",
      ],
      responsibilities: [
        "멀티 플랫폼 디지털 캠페인 관리",
        "캠페인 성과 및 ROI 최적화",
        "디지털 미디어 전략 개발",
        "디지털 자산에 대해 크리에이티브 팀과 협업",
        "캠페인 성과 및 인사이트 보고",
      ],
    },
    {
      title: "카피라이터",
      department: "크리에이티브",
      location: "뉴욕, NY",
      type: "정규직",
      description:
        "사람들을 행동으로 이끄는 매력적인 카피를 작성합니다. 소셜 미디어부터 TV 광고까지 모든 채널의 캠페인에서 작업합니다.",
      requirements: [
        "광고 분야 카피라이팅 경력 3년 이상",
        "수상 경력이 있는 캠페인 작업 포트폴리오",
        "여러 미디어 채널에 걸친 경험",
        "강력한 개념적 사고 능력",
        "관련 분야 학사 학위",
      ],
      responsibilities: [
        "통합 광고 캠페인을 위한 카피 작성",
        "크리에이티브 컨셉에 대해 아트 디렉터와 협업",
        "브랜드 보이스 및 메시징 전략 개발",
        "고객에게 크리에이티브 작업 프레젠테이션",
        "여러 접점에 걸쳐 카피 조정",
      ],
    },
    {
      title: "어카운트 매니저",
      department: "어카운트",
      location: "뉴욕, NY",
      type: "정규직",
      description:
        "강력한 고객 관계를 구축하고 완벽한 캠페인 실행을 보장합니다. 주요 고객 계정의 주요 연락 창구가 됩니다.",
      requirements: [
        "어카운트 관리 또는 고객 서비스 분야 2년 이상 경력",
        "강력한 프로젝트 관리 능력",
        "뛰어난 커뮤니케이션 및 프레젠테이션 능력",
        "여러 프로젝트를 동시에 관리한 경험",
        "학사 학위 우대",
      ],
      responsibilities: [
        "일상적인 고객 관계 관리",
        "캠페인 개발 및 실행 조정",
        "캠페인 결과 및 권장 사항 제시",
        "새로운 비즈니스 기회 식별",
        "프로젝트가 정시에 예산 내에서 제공되도록 보장",
      ],
    },
    {
      title: "크리에이티브 인턴",
      department: "크리에이티브",
      location: "뉴욕, NY",
      type: "인턴십",
      description:
        "실습 학습 경험을 위해 크리에이티브 팀에 합류하세요. 협업 환경에서 기술을 개발하면서 실제 캠페인에서 작업합니다.",
      requirements: [
        "현재 디자인, 광고 또는 관련 프로그램에 등록",
        "창의적 잠재력을 보여주는 포트폴리오",
        "Adobe Creative Suite 능숙",
        "강력한 직업 윤리 및 배우려는 열망",
        "3-6개월 약속 가능",
      ],
      responsibilities: [
        "고객 캠페인을 위한 크리에이티브 개발 지원",
        "디자인 및 제작 작업 지원",
        "브레인스토밍 세션 참여",
        "시니어 크리에이티브 전문가로부터 학습",
        "에이전시 문화 및 이니셔티브에 기여",
      ],
    },
  ]

  const benefits = [
    "경쟁력 있는 급여 및 성과 보너스",
    "종합 건강, 치과 및 시력 보험",
    "회사 매칭이 있는 401(k)",
    "유연한 PTO 및 안식년 기회",
    "전문 개발 예산",
    "원격 근무 유연성",
    "웰니스 프로그램 및 체육관 멤버십",
    "맨해튼의 크리에이티브 워크스페이스",
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Component */}
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light leading-tight mb-8">
            대담한 작업으로
            <br />
            커리어를 쌓으세요
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            사람들이 기억하는 캠페인을 만드는 팀에 합류하세요. 우리는 업계에 흔적을 남기고 싶어하는 재능 있는 개인을
            찾고 있습니다.
          </p>
        </div>
      </section>

      {/* Culture Section */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-8">왜 voicetwoo인가?</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">창의적 자유</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    업계 선도 브랜드를 위한 획기적인 캠페인에서 작업하세요. 우리는 대담한 아이디어를 탐구하고 창의적
                    경계를 넓힐 자유를 제공합니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">성장 기회</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    업계 리더의 멘토링, 전문 개발 예산, 주요 프로젝트를 이끌 기회로 커리어를 발전시키세요.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">워라밸</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    우리는 훌륭한 작업이 잘 쉰 마음에서 나온다고 믿습니다. 유연한 일정, 원격 근무 옵션, 넉넉한 PTO
                    정책을 즐기세요.
                  </p>
                </div>
              </div>
            </div>
            <div className="aspect-video relative overflow-hidden rounded-lg">
              <Image
                src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="함께 일하는 팀"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">복리후생 및 혜택</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                <p className="text-white/80">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">채용 공고</h2>
          <div className="space-y-4">
            {jobListings.map((job, index) => (
              <div key={index} className="border border-white/20 overflow-hidden rounded-lg">
                <button
                  onClick={() => setSelectedJob(selectedJob === index ? null : index)}
                  className="w-full p-6 text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-white/60">
                        <span>{job.department}</span>
                        <span>{job.location}</span>
                        <span>{job.type}</span>
                      </div>
                    </div>
                    <div className="text-white/40">{selectedJob === index ? "−" : "+"}</div>
                  </div>
                </button>

                {selectedJob === index && (
                  <div className="px-6 pb-6 border-t border-white/10">
                    <div className="pt-6 space-y-6">
                      <p className="text-white/80 leading-relaxed">{job.description}</p>

                      <div>
                        <h4 className="text-lg font-medium mb-3">요구 사항</h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start space-x-3">
                              <div className="w-1.5 h-1.5 bg-white/60 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-white/70 text-sm">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-medium mb-3">담당 업무</h4>
                        <ul className="space-y-2">
                          {job.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="flex items-start space-x-3">
                              <div className="w-1.5 h-1.5 bg-white/60 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-white/70 text-sm">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button className="border border-white/40 px-6 py-2 rounded-lg hover:bg-white hover:text-black transition-colors">
                        지원하기
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">지원 프로세스</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">01</span>
              </div>
              <h3 className="text-lg font-medium mb-2">지원</h3>
              <p className="text-white/70 text-sm">지원 포털을 통해 이력서와 포트폴리오를 제출하세요</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">02</span>
              </div>
              <h3 className="text-lg font-medium mb-2">검토</h3>
              <p className="text-white/70 text-sm">우리 팀이 관련 경험에 대한 지원서와 포트폴리오를 검토합니다</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">03</span>
              </div>
              <h3 className="text-lg font-medium mb-2">인터뷰</h3>
              <p className="text-white/70 text-sm">우리 팀과 만나 경험과 크리에이티브 접근 방식에 대해 논의합니다</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">04</span>
              </div>
              <h3 className="text-lg font-medium mb-2">환영</h3>
              <p className="text-white/70 text-sm">우리 팀에 합류하고 영향력을 만드는 작업을 시작하세요</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  )
}
