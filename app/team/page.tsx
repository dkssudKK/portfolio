import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function Team() {
  const teamMembers = [
    {
      name: "사라 첸",
      position: "크리에이티브 디렉터",
      bio: "광고 분야에서 12년의 경력을 가진 사라는 칸 라이언즈와 D&AD 어워드를 수상한 캠페인으로 우리의 크리에이티브 비전을 이끌고 있습니다. 그녀는 스토리텔링이 브랜드를 변화시키는 힘을 믿습니다.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["브랜드 전략", "크리에이티브 디렉션", "캠페인 개발"],
    },
    {
      name: "마커스 로드리게스",
      position: "전략 디렉터",
      bio: "마커스는 모든 캠페인에 깊이 있는 분석적 사고를 가져옵니다. 전 맥킨지 컨설턴트에서 광고 전략가로 전환한 그는 모든 크리에이티브 결정이 확실한 인사이트로 뒷받침되도록 보장합니다.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["시장 조사", "소비자 인사이트", "브랜드 포지셔닝"],
    },
    {
      name: "엠마 톰슨",
      position: "디지털 디렉터",
      bio: "엠마는 우리의 디지털 혁신 이니셔티브를 이끌고 있습니다. 그녀는 신기술 전문가이며 8년 이상 브랜드가 진화하는 디지털 환경을 탐색하도록 도왔습니다.",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["디지털 전략", "소셜 미디어", "퍼포먼스 마케팅"],
    },
    {
      name: "데이비드 김",
      position: "아트 디렉터",
      bio: "데이비드의 시각적 스토리텔링은 지난 10년간 가장 기억에 남는 캠페인들을 정의했습니다. 그의 작업은 전통적인 디자인 원칙과 최첨단 미학을 완벽하게 결합합니다.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["시각적 아이덴티티", "타이포그래피", "아트 디렉션"],
    },
    {
      name: "리사 박",
      position: "어카운트 디렉터",
      bio: "리사는 모든 캠페인의 완벽한 실행을 보장합니다. 그녀의 고객 관계는 포춘 500대 기업에 걸쳐 있으며, 복잡한 브리프를 획기적인 결과로 전환하는 것으로 알려져 있습니다.",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["고객 관계", "프로젝트 관리", "전략 기획"],
    },
    {
      name: "제임스 윌슨",
      position: "카피 디렉터",
      bio: "제임스는 사람들을 행동으로 이끄는 문구를 만듭니다. 그의 카피는 수백만 달러의 수익을 창출했으며 원 쇼와 웨비 어워드에서 인정받았습니다.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["카피라이팅", "브랜드 보이스", "콘텐츠 전략"],
    },
    {
      name: "마야 파텔",
      position: "데이터 디렉터",
      bio: "마야는 데이터를 캠페인 성공을 이끄는 실행 가능한 인사이트로 전환합니다. 그녀는 우리의 분석 팀을 이끌며 모든 결정이 실제 성과 지표로 정보를 얻도록 보장합니다.",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["분석", "성과 최적화", "데이터 과학"],
    },
    {
      name: "알렉스 리베라",
      position: "프로덕션 디렉터",
      bio: "알렉스는 모든 미디어에서 캠페인을 실현합니다. TV 광고부터 디지털 경험까지, 그는 모든 실행이 우리의 엄격한 크리에이티브 기준을 충족하도록 보장합니다.",
      image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=600",
      expertise: ["비디오 제작", "디지털 경험", "크리에이티브 기술"],
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light leading-tight mb-8">
            마법 뒤에 숨은
            <br />
            마인드를 만나보세요
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            우리 팀은 전략적 사고, 창의적 우수성, 기술적 전문성을 결합하여 단순히 주목을 끄는 것이 아니라 실질적인
            비즈니스 결과를 이끄는 캠페인을 제공합니다.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="aspect-square relative overflow-hidden mb-6">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium mb-1">{member.name}</h3>
                    <p className="text-white/60 text-sm">{member.position}</p>
                  </div>

                  <p className="text-white/80 text-sm leading-relaxed">{member.bio}</p>

                  <div>
                    <p className="text-white/60 text-xs mb-2">전문 분야</p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, skillIndex) => (
                        <span key={skillIndex} className="text-xs border border-white/20 px-2 py-1 text-white/70">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-8">우리의 리더십 철학</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-12">
            우리는 모든 목소리가 중요한 협업적 리더십을 믿습니다. 우리의 다양한 팀은 다양한 관점, 경험, 전문성을
            결합하여 문화와 시장을 넘어 공감하는 작업을 만듭니다.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-lg font-medium mb-4">다양한 관점</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                우리 팀은 다양한 배경, 문화, 사고 방식을 대표하여 우리의 작업이 다양한 청중에게 진정성 있게 말하도록
                보장합니다.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">지속적인 학습</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                우리는 지속적인 교육, 업계 컨퍼런스, 교차 기능 협업 기회를 통해 팀의 성장에 투자합니다.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">창의적 자유</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                우리는 팀에게 대담한 아이디어를 탐구하고 창의적 위험을 감수할 자율성을 부여하여 획기적인 작업이 나올 수
                있는 환경을 조성합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-8">우리 팀에 합류하세요</h2>
          <p className="text-white/70 text-lg mb-8">
            중요한 작업을 만들 준비가 되셨나요? 우리는 항상 뛰어난 인재를 찾고 있습니다.
          </p>
          <button className="border border-white/40 px-8 py-3 hover:bg-white hover:text-black transition-colors">
            채용 공고 보기
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
