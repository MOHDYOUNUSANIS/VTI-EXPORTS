"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { getSlug } from "@/lib/leather-data"

const leatherCategories = [
  {
    title: "Cow Leather",
    items: [
      "Cow Brush Off",
      "Cow Nubuck Brown",
      "Cow Nubuck Tan",
      "Cow Soho",
      "Cow Nubuck Olive",
      "Cow Milled Floter",
      "Cow Nano Imp",
      "Cow New Booty Imp",
      "Cow Oily NDM",
      "Cow Milled Chennai",
      "Cow Annaline 11",
      "Cow Nappa Black",
      "Cow Annaline 13",
      "Cow Nappa Tan",
      "Cow Smooth Waxy",
      "Cow Glazed",
      "Cow Waxy Imp",
      "Cow Cloud",
      "Cow Sky Tumble Milled",
      "Cow Milled Nubuck",
      "Cow Hard Waxy J",
      "Cow Crazy",
      "Cow Milled Nubuck Oily",
      "Cow Brush Off Grey",
      "Cow Ranger",
      "Cow Crust Nappa",
      "Cow Crust Burnish",
      "Cow DDM Milled"
    ]
  },
  {
    title: "Buff Leather",
    items: [
      "Buff Nubuck",
      "Buff Waxy",
      "Buff Ranger Oily",
      "Buff Crunch",
      "Buff Suede",
      "Buff Sabana",
      "Buff Nubuck Grey",
      "Buff Soho",
      "Buff Shrunk"
    ]
  },
  {
    title: "Goat Leather",
    items: [
      "Goat Oily Suede",
      "Goat Suede Black",
      "Goat Nubuck",
      "Goat Suede Tan",
      "Goat Chicago Pullup",
      "Goat Chicago",
      "Goat Milled Glaze",
      "Goat Nappa",
      "Goat Shrunken"
    ]
  },
  {
    title: "Harness Leather",
    items: [
      "We also make harness leather"
    ]
  }
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLeatherOpen, setIsLeatherOpen] = useState(false)
  const [isMobileLeatherOpen, setIsMobileLeatherOpen] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-md border-b border-border/40 shadow-sm">
      <nav className={`flex items-center justify-between px-6 max-w-7xl mx-auto w-full transition-all duration-300 ${
        isScrolled ? "py-4 lg:px-12" : "py-6 lg:px-12"
      }`}>
        {/* Logo and Brand Name */}
        <Link href="/#home" className="flex items-center gap-3.5 z-10" aria-label="VTI Exports">
          <Image
            src="/images/logo.png"
            alt="VTI Exports Logo"
            width={48}
            height={48}
            priority
            className="h-12 w-auto object-contain"
          />
          <span className="font-sans font-bold uppercase tracking-wider text-foreground text-base sm:text-lg lg:text-xl whitespace-nowrap">
            VTI EXPORTS
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <Link
            href="/#home"
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors font-semibold"
          >
            Home
          </Link>

          {/* Leather Dropdown Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setIsLeatherOpen(true)}
            onMouseLeave={() => setIsLeatherOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-sm tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors font-semibold py-2"
            >
              Leather
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isLeatherOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLeatherOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[850px] bg-background/95 backdrop-blur-md border border-border shadow-xl p-8 grid grid-cols-4 gap-6 rounded-md animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                {leatherCategories.map((category) => (
                  <div key={category.title} className="flex flex-col gap-3">
                    <h4 className="text-xs font-bold tracking-[0.15em] uppercase border-b border-border/60 pb-1.5 text-foreground">
                      {category.title}
                    </h4>
                    <ul className="flex flex-col gap-1.5">
                      {category.items.map((item) => (
                        <li key={item}>
                          {item === "We also make harness leather" ? (
                            <span className="text-[11px] text-muted-foreground/60 italic block py-0.5 font-sans font-medium select-none">
                              {item}
                            </span>
                          ) : (
                            <Link
                              href={`/leather/${getSlug(item)}`}
                              className="text-[11px] text-muted-foreground hover:text-foreground transition-colors block py-0.5 font-sans font-medium"
                              onClick={() => setIsLeatherOpen(false)}
                            >
                              {item}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/#manufacturing"
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors font-semibold"
          >
            Manufacturing Unit
          </Link>
          <Link
            href="/#tannery"
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors font-semibold"
          >
            Tannery
          </Link>
          <Link
            href="/#about"
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors font-semibold"
          >
            About
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-foreground z-10"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border px-6 py-6 lg:hidden shadow-lg max-h-[85vh] overflow-y-auto animate-in fade-in slide-in-from-top-5 duration-200">
            <div className="flex flex-col gap-4">
              <Link
                href="/#home"
                className="text-base tracking-[0.2em] uppercase text-foreground font-semibold py-2 border-b border-border/40"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>

              {/* Mobile Leather Accordion */}
              <div className="border-b border-border/40 py-2">
                <button
                  onClick={() => setIsMobileLeatherOpen(!isMobileLeatherOpen)}
                  className="flex items-center justify-between w-full text-base tracking-[0.2em] uppercase text-foreground font-semibold"
                >
                  <span>Leather</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMobileLeatherOpen ? 'rotate-180' : ''}`} />
                </button>

                {isMobileLeatherOpen && (
                  <div className="flex flex-col gap-4 mt-4 pl-4 border-l border-border/60">
                    {leatherCategories.map((category) => (
                      <div key={category.title}>
                        <button
                          onClick={() => setExpandedCategory(expandedCategory === category.title ? null : category.title)}
                          className="flex items-center justify-between w-full text-xs tracking-[0.15em] uppercase text-foreground/80 font-semibold py-1"
                        >
                          <span>{category.title}</span>
                          <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${expandedCategory === category.title ? 'rotate-180' : ''}`} />
                        </button>

                        {expandedCategory === category.title && (
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 pl-3 py-1 bg-secondary/30 rounded">
                            {category.items.map((item) => (
                              item === "We also make harness leather" ? (
                                <span
                                  key={item}
                                  className="text-[11px] text-muted-foreground/60 italic py-1 font-sans font-medium select-none"
                                >
                                  {item}
                                </span>
                              ) : (
                                <Link
                                  key={item}
                                  href={`/leather/${getSlug(item)}`}
                                  className="text-[11px] text-muted-foreground hover:text-foreground py-1 font-sans font-medium"
                                  onClick={() => {
                                    setIsOpen(false)
                                    setIsMobileLeatherOpen(false)
                                    setExpandedCategory(null)
                                  }}
                                >
                                  {item}
                                </Link>
                              )
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#manufacturing"
                className="text-base tracking-[0.2em] uppercase text-foreground font-semibold py-2 border-b border-border/40"
                onClick={() => setIsOpen(false)}
              >
                Manufacturing Unit
              </Link>

              <Link
                href="/#tannery"
                className="text-base tracking-[0.2em] uppercase text-foreground font-semibold py-2 border-b border-border/40"
                onClick={() => setIsOpen(false)}
              >
                Tannery
              </Link>

              <Link
                href="/#about"
                className="text-base tracking-[0.2em] uppercase text-foreground font-semibold py-2"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
