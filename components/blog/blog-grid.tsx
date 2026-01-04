"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

export function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = [
    "All",
    "Tips",
    "Personal Finance",
    "Remittances",
    "Legal Matters",
    "Culture and Lifestyle",
    "News",
  ]

  const blogPosts = [
    {
      category: "Personal Finance",
      title: "Build your future: 5 ways good credit helps you",
      author: "Sarah Kimani",
      date: "Feb 28, 2025",
      image: "/financial-planning-african-woman.jpg",
      slug: "ways-good-credit-helps-you",
    },
    {
      category: "Remittances",
      title: "How to send money to Kenya from the US for free",
      author: "James Omondi",
      date: "Feb 15, 2025",
      image: "/sending-money-mobile-phone-kenya.jpg",
      slug: "send-money-kenya-free",
    },
    {
      category: "Remittances",
      title: "What are the taxes for receiving money from abroad?",
      author: "Grace Mwangi",
      date: "Feb 10, 2025",
      image: "/tax-documents-money-transfer.jpg",
      slug: "taxes-receiving-money-abroad",
    },
    {
      category: "Tips",
      title: "What is the best app to send money to Kenya?",
      author: "Peter Kamau",
      date: "Feb 5, 2025",
      image: "/smartphone-money-transfer-app.jpg",
      slug: "best-app-send-money-kenya",
    },
    {
      category: "Personal Finance",
      title: "How to check your credit history",
      author: "Mary Njeri",
      date: "Jan 28, 2025",
      image: "/credit-score-report-african-person.jpg",
      slug: "check-credit-history",
    },
    {
      category: "Remittances",
      title: "What do I need to send money to East Africa?",
      author: "David Mutua",
      date: "Jan 20, 2025",
      image: "/documents-id-money-transfer.jpg",
      slug: "what-need-send-money-east-africa",
    },
    {
      category: "Remittances",
      title: "How much money can you send to Kenya per month?",
      author: "Lucy Wanjiru",
      date: "Jan 15, 2025",
      image: "/mobile-money-m-pesa-kenya.jpg",
      slug: "money-limit-kenya-per-month",
    },
    {
      category: "Culture and Lifestyle",
      title: "Top 5 places to visit in Nairobi",
      author: "John Otieno",
      date: "Jan 10, 2025",
      image: "/nairobi-city-skyline-kenya.jpg",
      slug: "top-places-visit-nairobi",
    },
    {
      category: "Tips",
      title: "How to save money on international transfers",
      author: "Anne Achieng",
      date: "Jan 5, 2025",
      image: "/savings-piggy-bank-money-transfer.jpg",
      slug: "save-money-international-transfers",
    },
    {
      category: "Legal Matters",
      title: "Understanding money transfer regulations in Kenya",
      author: "Michael Waweru",
      date: "Dec 28, 2024",
      image: "/legal-documents-regulations-kenya.jpg",
      slug: "money-transfer-regulations-kenya",
    },
    {
      category: "Personal Finance",
      title: "Building an emergency fund while sending remittances",
      author: "Faith Wambui",
      date: "Dec 20, 2024",
      image: "/emergency-fund-savings-african-family.jpg",
      slug: "emergency-fund-remittances",
    },
    {
      category: "News",
      title: "The rise of digital payments in East Africa",
      author: "Robert Kiprop",
      date: "Dec 15, 2024",
      image: "/mobile-payment-digital-east-africa.jpg",
      slug: "digital-payments-east-africa",
    },
  ]

  const filteredPosts =
    selectedCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold cursor-pointer transition-all ${
                selectedCategory === category
                  ? "bg-felix-dark text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <Link key={idx} href={`/blog/${post.slug}`} className="group cursor-pointer">
              <article className="bg-white rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-felix-cyan transition-all hover:shadow-xl">
                <div className="relative h-48 bg-slate-100">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold text-felix-dark mb-2 uppercase tracking-wider">{post.category}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-felix-dark transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
