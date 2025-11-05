"use client"

import { useState } from "react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function Resources() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const resources = [
    {
      title: "Brand Strategy Playbook",
      description: "A comprehensive guide to developing winning brand strategies that drive business growth.",
      category: "strategy",
      type: "PDF Guide",
      pages: "45 pages",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Creative Brief Template",
      description: "Our proven template for writing creative briefs that inspire breakthrough work.",
      category: "creative",
      type: "Template",
      pages: "8 pages",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Digital Marketing ROI Calculator",
      description: "Calculate and optimize your digital marketing return on investment across all channels.",
      category: "digital",
      type: "Excel Tool",
      pages: "Interactive",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Campaign Performance Dashboard",
      description: "Track key metrics and KPIs with our comprehensive campaign performance template.",
      category: "analytics",
      type: "Dashboard",
      pages: "Interactive",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Brand Voice & Tone Guide",
      description: "Develop a consistent brand voice that resonates with your target audience.",
      category: "creative",
      type: "PDF Guide",
      pages: "32 pages",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Social Media Content Calendar",
      description: "Plan and organize your social media content with our strategic calendar template.",
      category: "digital",
      type: "Template",
      pages: "12 months",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Market Research Framework",
      description: "Conduct thorough market research with our step-by-step framework and tools.",
      category: "strategy",
      type: "PDF Guide",
      pages: "28 pages",
      image: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Creative Presentation Template",
      description: "Present your creative work with impact using our professional presentation template.",
      category: "creative",
      type: "PowerPoint",
      pages: "25 slides",
      image: "https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
    {
      title: "Media Planning Toolkit",
      description: "Plan and optimize your media spend across traditional and digital channels.",
      category: "strategy",
      type: "Excel Tool",
      pages: "Interactive",
      image: "https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=400",
      downloadUrl: "#",
    },
  ]

  const categories = [
    { id: "all", label: "All Resources" },
    { id: "strategy", label: "Strategy" },
    { id: "creative", label: "Creative" },
    { id: "digital", label: "Digital" },
    { id: "analytics", label: "Analytics" },
  ]

  const filteredResources =
    selectedCategory === "all" ? resources : resources.filter((resource) => resource.category === selectedCategory)

  const insights = [
    {
      title: "The Future of Brand Storytelling",
      description: "How emerging technologies are reshaping the way brands connect with audiences.",
      readTime: "8 min read",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      title: "Data-Driven Creative: Finding the Balance",
      description: "Leveraging analytics to inform creative decisions without stifling innovation.",
      readTime: "6 min read",
      image: "https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      title: "Building Authentic Brand Communities",
      description: "Strategies for creating genuine connections between brands and their audiences.",
      readTime: "10 min read",
      image: "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Component */}
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light leading-tight mb-8">
            Tools & Resources
            <br />
            for Bold Brands
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            Access our collection of strategic frameworks, creative templates, and industry insights to elevate your
            brand and campaigns.
          </p>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="px-6 py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 border rounded-lg transition-colors ${
                  selectedCategory === category.id
                    ? "border-white bg-white text-black"
                    : "border-white/40 hover:border-white/60"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Resource Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => (
              <div
                key={index}
                className="border border-white/20 overflow-hidden rounded-lg group hover:border-white/40 transition-colors"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={resource.image || "/placeholder.svg"}
                    alt={resource.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs text-white/60 uppercase tracking-wider">{resource.type}</span>
                    <span className="text-xs text-white/60">{resource.pages}</span>
                  </div>
                  <h3 className="text-lg font-medium mb-3">{resource.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">{resource.description}</p>
                  <button className="w-full border border-white/40 py-2 rounded-lg hover:bg-white hover:text-black transition-colors">
                    Download Free
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Insights */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Industry Insights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="aspect-video relative overflow-hidden rounded-lg mb-4">
                  <Image
                    src={insight.image || "/placeholder.svg"}
                    alt={insight.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-white/60">{insight.readTime}</span>
                  <h3 className="text-lg font-medium group-hover:text-white/80 transition-colors">{insight.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-8">Stay Updated</h2>
          <p className="text-white/70 text-lg mb-8">
            Get the latest resources, insights, and industry trends delivered to your inbox monthly.
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent border border-white/40 px-4 py-3 rounded-lg focus:border-white focus:outline-none"
            />
            <button className="border border-white/40 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Resource Categories Overview */}
      <section className="px-6 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">What You'll Find</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">📊</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Strategic Frameworks</h3>
              <p className="text-white/70 text-sm">Proven methodologies for brand strategy and market positioning</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">🎨</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Creative Templates</h3>
              <p className="text-white/70 text-sm">Ready-to-use templates for briefs, presentations, and campaigns</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">📱</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Digital Tools</h3>
              <p className="text-white/70 text-sm">Calculators, dashboards, and planning tools for digital marketing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 border border-white/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sm">📈</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Industry Insights</h3>
              <p className="text-white/70 text-sm">Latest trends, research, and thought leadership from our experts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  )
}
