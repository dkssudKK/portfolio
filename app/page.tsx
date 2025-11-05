"use client"

import Image from "next/image"
import Navigation from "@/components/navigation"
import DarkVeil from "@/components/DarkVeil"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Footer from "@/components/footer"

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const tickerRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const aboutMeRef = useRef<HTMLDivElement>(null)
  const portfolioRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hero section entrance animation
    const tl = gsap.timeline()

    tl.fromTo(headlineRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" })
      .fromTo(
        tickerRef.current,
        { opacity: 0, x: -100 },
        { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
        "-=0.8",
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6",
      )

    // Section headers animation
    gsap.fromTo(
      ".section-header",
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".section-header",
          start: "top 85%",
        },
      },
    )

    gsap.fromTo(
      ".portfolio-item",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: portfolioRef.current,
          start: "top 80%",
        },
      },
    )

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const portfolioImages = [
    {
      src: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Architecture",
    },
    {
      src: "https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Street Art",
    },
    {
      src: "https://images.pexels.com/photos/1337380/pexels-photo-1337380.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Orange Design",
    },
    {
      src: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Blue Portrait",
    },
    {
      src: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Silhouette",
    },
    {
      src: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Sky",
    },
    {
      src: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Smartphone",
    },
    {
      src: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Green Lamp",
    },
    {
      src: "https://images.pexels.com/photos/1040499/pexels-photo-1040499.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Leopard Print",
    },
    {
      src: "https://images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Pottery",
    },
    {
      src: "https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Geometric",
    },
    {
      src: "https://images.pexels.com/photos/1337380/pexels-photo-1337380.jpeg?auto=compress&cs=tinysrgb&w=400",
      alt: "Orange Brand",
    },
  ]

  const portfolioProjects = [
    {
      title: "프로젝트 1",
      description: "웹 디자인 및 개발",
      image: "/modern-web-design-project.jpg",
      tags: ["디자인", "개발"],
      link: "https://calendar-ten-khaki.vercel.app",
    },
    {
      title: "프로젝트 2",
      description: "모바일 앱 UI/UX",
      image: "/mobile-app-interface.png",
      tags: ["UI/UX", "모바일"],
      link: "https://v0-budgeting-app-logic.vercel.app",
    },
    {
      title: "프로젝트 3",
      description: "브랜딩 및 아이덴티티",
      image: "/brand-identity-design.png",
      tags: ["브랜딩", "그래픽"],
      link: "https://v0-katachi-oj.vercel.app",
    },
    {
      title: "프로젝트 4",
      description: "이커머스 플랫폼",
      image: "/ecommerce-website-design.png",
      tags: ["웹", "이커머스"],
      link: "https://your-project-4.vercel.app",
    },
    {
      title: "프로젝트 5",
      description: "소셜 미디어 캠페인",
      image: "/social-media-campaign.png",
      tags: ["마케팅", "SNS"],
      link: "https://your-project-5.vercel.app",
    },
    {
      title: "프로젝트 6",
      description: "인터랙티브 웹 경험",
      image: "/interactive-web-experience.jpg",
      tags: ["웹", "인터랙티브"],
      link: "https://your-project-6.vercel.app",
    },
  ]

  return (
    <div className="bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section ref={heroRef} className="relative flex flex-col justify-end h-screen px-6 pb-16 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <DarkVeil
            hueShift={15}
            noiseIntensity={0.02}
            scanlineIntensity={0.05}
            speed={0.3}
            scanlineFrequency={0.5}
            warpAmount={0.1}
            resolutionScale={0.8}
          />
        </div>

        <div className="relative z-20 max-w-4xl w-full">
          <h1 ref={headlineRef} className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8 text-left">
            결과를 이끄는
            <br />
            대담한 캠페인 제작
          </h1>
        </div>

        <div ref={tickerRef} className="relative z-20 w-screen -mx-6 overflow-hidden mb-6">
          <div className="flex animate-scroll">
            {/* First set of images */}
            {portfolioImages.map((image, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 w-32 h-40 relative overflow-hidden rounded-lg mr-3 hover:scale-105 transition-transform duration-300"
              >
                <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {portfolioImages.map((image, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 w-32 h-40 relative overflow-hidden rounded-lg mr-3 hover:scale-105 transition-transform duration-300"
              >
                <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-20 max-w-4xl w-full">
          <div ref={subtitleRef} className="text-white/60 text-xs text-left">
            <p>
              영향력을 만들 준비가 된 브랜드를 위한
              <br />
              전략적 크리에이티브 솔루션
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={portfolioRef} className="bg-black px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-header text-3xl md:text-4xl font-light mb-12">작업물</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioProjects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-item group relative overflow-hidden rounded-lg border border-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer block"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-white/5">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-lg font-medium border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
                      보기 →
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-2 group-hover:text-white/90 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-black px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-header text-3xl md:text-4xl font-light mb-16">나에 대한 소개</h2>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-light mb-6 text-white/90">현재의 기술력</h3>
              <p className="text-white/70 leading-relaxed mb-8">
                고등학교 3학년 재학 중이며, 웹 개발에 대한 열정으로 다양한 프로젝트를 진행해왔습니다. 프론트엔드 개발을
                중심으로 사용자 경험을 최우선으로 생각하며, 최신 기술 스택을 활용한 실용적인 웹 애플리케이션을
                구축합니다.
              </p>

              <div className="space-y-4">
                <div className="border-l-2 border-white/30 pl-4">
                  <h4 className="text-lg font-medium mb-2">프론트엔드 개발</h4>
                  <p className="text-white/60 text-sm">React, Next.js를 활용한 모던 웹 애플리케이션 개발</p>
                </div>
                <div className="border-l-2 border-white/30 pl-4">
                  <h4 className="text-lg font-medium mb-2">UI/UX 디자인</h4>
                  <p className="text-white/60 text-sm">사용자 중심의 직관적인 인터페이스 설계</p>
                </div>
                <div className="border-l-2 border-white/30 pl-4">
                  <h4 className="text-lg font-medium mb-2">반응형 웹</h4>
                  <p className="text-white/60 text-sm">모든 디바이스에서 최적화된 경험 제공</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-light mb-6 text-white/90">기술 스택</h3>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">React & Next.js</span>
                    <span className="text-sm text-white/60">고급</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-[85%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">JavaScript / TypeScript</span>
                    <span className="text-sm text-white/60">고급</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 w-[80%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">HTML & CSS</span>
                    <span className="text-sm text-white/60">전문가</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 w-[90%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">Tailwind CSS</span>
                    <span className="text-sm text-white/60">고급</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 w-[85%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">UI/UX Design</span>
                    <span className="text-sm text-white/60">중급</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 w-[70%]"></div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 border border-white/10 rounded-lg bg-white/5">
                <h4 className="text-lg font-medium mb-3">추가 기술</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Git</span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Vercel</span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Figma</span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">GSAP</span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Responsive Design</span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs">API Integration</span>
                </div>
              </div>
            </div>
          </div>

          {/* 통계 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 border border-white/10 rounded-lg bg-white/5 text-center">
              <div className="text-3xl font-light mb-2">6+</div>
              <div className="text-white/60 text-sm">완료한 프로젝트</div>
            </div>
            <div className="p-6 border border-white/10 rounded-lg bg-white/5 text-center">
              <div className="text-3xl font-light mb-2">2+</div>
              <div className="text-white/60 text-sm">개발 경력 (년)</div>
            </div>
            <div className="p-6 border border-white/10 rounded-lg bg-white/5 text-center">
              <div className="text-3xl font-light mb-2">5+</div>
              <div className="text-white/60 text-sm">기술 스택</div>
            </div>
            <div className="p-6 border border-white/10 rounded-lg bg-white/5 text-center">
              <div className="text-3xl font-light mb-2">100%</div>
              <div className="text-white/60 text-sm">열정</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
