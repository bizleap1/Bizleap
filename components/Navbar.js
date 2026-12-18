'use client'

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/router"
import { FiDownload, FiChevronDown } from "react-icons/fi"
import { getWhatsAppContextForPath, trackWhatsAppClick } from "../lib/whatsapp"

export default function Navbar({ topOffset = false }) {
  const router = useRouter()
  const isCreatorsPage = router.pathname === "/creators"
  const waContext = getWhatsAppContextForPath(router.asPath || router.pathname || "/")
  
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [teamOpen, setTeamOpen] = useState(false)
  const [founderOpen, setFounderOpen] = useState(false)
  const [staffingOpen, setStaffingOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Our Work", href: "/work" },
    { name: "Blogs", href: "/blogs" },
    { name: "Creators", href: "/creators" },
    { name: "Team", href: "/team" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  const serviceSubmenu = [
    { name: "Development Services", href: "https://www.bizdevelopment.in/" },
    { name: "Brand Identity", href: "/brandidentity" },
    { name: "Social Media Marketing", href: "/socialmedia" },
    { name: "SEO & Website Audits", href: "/seowebsite" },
    { name: "AI Services", href: "/aiservices" },
  ]

  const teamSubmenu = [
    { 
      name: "Co-Founders", 
      href: "#",
      subItems: [
        { name: "Akshat Soni", href: "/authors/akshat-soni" },
        { name: "Kaushal B", href: "/authors/kaushal-b" },
      ]
    },
    { name: "Our Team", href: "/team" },
  ]



  // Handle scroll to toggle background
  useEffect(() => {
    let rafId = null
    const handleScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        setScrolled(window.scrollY > 50)
      })
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <nav
      className={`fixed left-0 right-0 w-full z-50 shadow-md transition-all duration-300 print:hidden ${
        topOffset ? "top-10" : "top-0"
      } ${
        scrolled ? "bg-black text-white border-b border-white/10" : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link href="/" className="cursor-pointer flex items-center gap-2">
            <div className="relative w-[100px] h-[36px] md:w-[140px] md:h-[50px]">
              <Image
                src="/logo.png"
                alt="Bizleap Logo"
                fill
                sizes="(max-width: 768px) 100px, 140px"
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.name === "Services" ? (
                  <div 
                    className="relative group"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="relative font-medium flex items-center gap-1"
                      >
                        {link.name}
                        <FiChevronDown className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                        <motion.span
                          layoutId="underline"
                          className="absolute left-0 bottom-0 w-full h-0.5 bg-yellow-500 rounded"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    </div>
                    
                    {/* Services Submenu */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          className="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm rounded-lg shadow-lg py-2 z-50"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          onMouseEnter={() => setServicesOpen(true)}
                          onMouseLeave={() => setServicesOpen(false)}
                        >
                          {serviceSubmenu.map((subItem) => (
                            <div key={subItem.name} className="relative group/sub">
                              {subItem.subItems ? (
                                <div 
                                  className="relative"
                                  onMouseEnter={() => setStaffingOpen(true)}
                                  onMouseLeave={() => setStaffingOpen(false)}
                                >
                                  <div 
                                    className="flex items-center justify-between px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200 cursor-pointer"
                                    onClick={() => router.push(subItem.href)}
                                  >
                                    <span className="relative">
                                      {subItem.name}
                                    </span>
                                    <FiChevronDown className="rotate-[-90deg] w-4 h-4" />
                                  </div>
                                  
                                  <AnimatePresence>
                                    {staffingOpen && (
                                        <motion.div
                                          className="absolute top-0 left-full ml-0.5 w-max min-w-[200px] bg-black/95 backdrop-blur-sm rounded-lg shadow-lg py-2 z-50"
                                          initial={{ opacity: 0, x: -10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          exit={{ opacity: 0, x: -10 }}
                                          transition={{ duration: 0.2 }}
                                        >
                                          {subItem.subItems.map((child) => (
                                            <Link
                                              key={child.name}
                                              href={child.href}
                                              className="block px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200 whitespace-nowrap"
                                            >
                                              {child.name}
                                            </Link>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  className="block px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200"
                                >
                                  <span className="relative">
                                    {subItem.name}
                                    <motion.span
                                      className="absolute left-0 bottom-0 w-full h-0.5 bg-yellow-500 rounded"
                                      initial={{ scaleX: 0 }}
                                      whileHover={{ scaleX: 1 }}
                                      transition={{ duration: 0.3 }}
                                    />
                                  </span>
                                </Link>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.name === "Team" ? (
                  <div 
                    className="relative group"
                    onMouseEnter={() => setTeamOpen(true)}
                    onMouseLeave={() => setTeamOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="relative font-medium flex items-center gap-1"
                      >
                        {link.name}
                        <FiChevronDown className={`transition-transform duration-200 ${teamOpen ? 'rotate-180' : ''}`} />
                        <motion.span
                          layoutId="underline"
                          className="absolute left-0 bottom-0 w-full h-0.5 bg-yellow-500 rounded"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    </div>
                    
                    {/* Team Submenu */}
                    <AnimatePresence>
                      {teamOpen && (
                        <motion.div
                          className="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm rounded-lg shadow-lg py-2 z-50"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          onMouseEnter={() => setTeamOpen(true)}
                          onMouseLeave={() => setTeamOpen(false)}
                        >
                          {teamSubmenu.map((subItem) => (
                            <div key={subItem.name} className="relative group/sub">
                              {subItem.subItems ? (
                                <div 
                                  className="relative"
                                  onMouseEnter={() => setFounderOpen(true)}
                                  onMouseLeave={() => setFounderOpen(false)}
                                >
                                  <div className="flex items-center justify-between px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200 cursor-pointer">
                                    <span className="relative">
                                      {subItem.name}
                                    </span>
                                    <FiChevronDown className="rotate-[-90deg] w-4 h-4" />
                                  </div>
                                  
                                  {/* Founder Sub-submenu (Desktop) */}
                                  <AnimatePresence>
                                    {founderOpen && (
                                        <motion.div
                                          className="absolute top-0 right-full mr-0.5 w-max min-w-[200px] bg-black/95 backdrop-blur-sm rounded-lg shadow-lg py-2 z-50"
                                          initial={{ opacity: 0, x: 10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          exit={{ opacity: 0, x: 10 }}
                                          transition={{ duration: 0.2 }}
                                        >
                                          {subItem.subItems.map((child) => (
                                            <Link
                                              key={child.name}
                                              href={child.href}
                                              className="block px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200 whitespace-nowrap"
                                            >
                                              {child.name}
                                            </Link>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  className="block px-4 py-3 hover:bg-gray-800/50 transition-colors duration-200"
                                >
                                  {subItem.name}
                                </Link>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className="relative font-medium"
                  >
                    {link.name}
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 bottom-0 w-full h-0.5 bg-yellow-500 rounded"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                )}
              </div>
            ))}



            {/* Primary WhatsApp CTA Button */}
            <a
              href={waContext.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  ...waContext,
                  cta_location: "navbar_desktop",
                })
              }
              className="ml-2 px-4 py-2 bg-white text-black rounded hover:bg-yellow-400 font-medium transition-colors duration-200 whitespace-nowrap"
            >
              Chat with Our Team →
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 space-y-1"
            >
              <span
                className={`block h-1 w-8 bg-white transition-transform duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-1 w-8 bg-white transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-1 w-8 bg-white transition-transform duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={`md:hidden px-4 pt-2 pb-4 space-y-2 overflow-y-auto max-h-[calc(100vh-64px)] ${
              scrolled ? "bg-black text-white" : "bg-black text-white"
            }`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.name === "Services" ? (
                  <div>
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="flex-1 text-left px-4 py-2 font-medium hover:bg-gray-800 rounded"
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                      <button
                        className="px-4 py-2"
                        onClick={() => setServicesOpen(!servicesOpen)}
                      >
                        <FiChevronDown className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    
                    {/* Mobile Services Submenu */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {serviceSubmenu.map((subItem) => (
                            <div key={subItem.name}>
                              {subItem.subItems ? (
                                <div>
                                  <div className="flex items-center">
                                    <Link
                                      href={subItem.href}
                                      className="flex-1 text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
                                      onClick={() => {
                                        setMenuOpen(false)
                                        setServicesOpen(false)
                                      }}
                                    >
                                      {subItem.name}
                                    </Link>
                                    <button
                                      className="px-3 py-2 text-gray-300"
                                      onClick={() => setStaffingOpen(!staffingOpen)}
                                    >
                                      <FiChevronDown className={`transition-transform duration-200 ${staffingOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                  </div>
                                  
                                  <AnimatePresence>
                                    {staffingOpen && (
                                      <motion.div
                                        className="ml-8 mt-1 space-y-1 border-l border-gray-600 pl-2"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                      >
                                        {subItem.subItems.map((child) => (
                                          <Link
                                            key={child.name}
                                            href={child.href}
                                            className="block px-4 py-2 text-gray-400 hover:bg-gray-800 rounded"
                                            onClick={() => {
                                              setMenuOpen(false)
                                              setServicesOpen(false)
                                              setStaffingOpen(false)
                                            }}
                                          >
                                            {child.name}
                                          </Link>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  className="block px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
                                  onClick={() => {
                                    setMenuOpen(false)
                                    setServicesOpen(false)
                                  }}
                                >
                                  {subItem.name}
                                </Link>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.name === "Team" ? (
                  <div>
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="flex-1 text-left px-4 py-2 font-medium hover:bg-gray-800 rounded"
                        onClick={() => {
                          if (link.href !== "#") setMenuOpen(false)
                        }}
                      >
                        {link.name}
                      </Link>
                      <button
                        className="px-4 py-2"
                        onClick={() => setTeamOpen(!teamOpen)}
                      >
                        <FiChevronDown className={`transition-transform duration-200 ${teamOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    
                    {/* Mobile Team Submenu */}
                    <AnimatePresence>
                      {teamOpen && (
                        <motion.div
                          className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {teamSubmenu.map((subItem) => (
                            <div key={subItem.name}>
                              {subItem.subItems ? (
                                <div>
                                  <div className="flex items-center">
                                    <button
                                      className="flex-1 text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
                                      onClick={() => setFounderOpen(!founderOpen)}
                                    >
                                      {subItem.name}
                                    </button>
                                    <button
                                      className="px-3 py-2"
                                      onClick={() => setFounderOpen(!founderOpen)}
                                    >
                                      <FiChevronDown className={`transition-transform duration-200 ${founderOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                  </div>
                                  
                                  <AnimatePresence>
                                    {founderOpen && (
                                      <motion.div
                                        className="ml-8 mt-1 space-y-1 border-l border-gray-600 pl-2"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                      >
                                        {subItem.subItems.map((child) => (
                                          <Link
                                            key={child.name}
                                            href={child.href}
                                            className="block px-4 py-2 text-gray-400 hover:bg-gray-800 rounded"
                                            onClick={() => {
                                              setMenuOpen(false)
                                              setTeamOpen(false)
                                              setFounderOpen(false)
                                            }}
                                          >
                                            {child.name}
                                          </Link>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  className="block px-4 py-2 text-gray-300 hover:bg-gray-800 rounded"
                                  onClick={() => {
                                    setMenuOpen(false)
                                    setTeamOpen(false)
                                  }}
                                >
                                  {subItem.name}
                                </Link>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className="block px-4 py-2 font-medium hover:bg-gray-800 rounded"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}



            {/* Primary WhatsApp CTA Mobile */}
            <a
              href={waContext.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick({
                  ...waContext,
                  cta_location: "navbar_mobile",
                })
                setMenuOpen(false)
              }}
              className="block px-4 py-2 mt-2 bg-white text-black rounded font-medium hover:bg-yellow-400"
            >
              Chat with Our Team →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}