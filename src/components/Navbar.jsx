import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  Clock,
  Calendar,
  MapPin,
} from "lucide-react";
import RichLogo from "./RichLogo";
import {
  bulksms,
  bulkvoice,
  whatsappservice,
  digitalmarketing,
  whatsappchatbot,
  digitalautomation,
  designdevelopment,
  graphicdesign,
  alertsystem,
  ivrsystem,
  bulkemail,
  outdoormarketing,
  automobile,
  banking,
  brodcasting,
  ecommerce,
  education,
  entertainment,
  finance,
  fitness,
  hospital,
  insurance,
  realestate,
  travel,
  career,
  blog,
  howtoguide,
  faq,
} from "../assets";

// Clinic information
const clinics = [
  {
    id: 1,
    name: "Deolali Camp Clinic",
    address: "59-60, Howson Rd, near MSEB office, Deolali Camp, Nashik",
    phone: "+919021256647",
    // secondaryPhone: "9021256647",
    hours: "Mon–Sat: 10:30 AM – 9:00 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.2780598558447!2d73.8344327!3d19.9548052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd9553a6822c55%3A0xb1e4f0ae27957fe2!2sDr.%20Joshi%27s%20Care%20%26%20Cure%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1756881578216!5m2!1sen!2sin",
  },
  {
    id: 2,
    name: "Nashik Road Clinic",
    address:
      "203-204, Hari Amantran, Datta Mandir Rd, near Dattamandir, Nashik Road, Nashik",
    phone: "+918149049104",
    hours: "Mon–Sat: 10:30 AM – 9:00 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.5211240099898!2d73.8303748!3d19.902432999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd958535bd1099%3A0x4813ba22d2d1d82!2sDr.%20Joshi%27s%20Care%20%26%20Cure%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1756881602062!5m2!1sen!2sin",
  },
];

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Services",
    submenu: [
      {
        label: "Bulk SMS",
        path: "/products/bulk-sms",
        description:
          "Secure, timely delivery of Transactional, Promotional, OTP...",
        image: bulksms,
      },
      {
        label: "Bulk Voice",
        path: "/products/bulk-voice",
        description:
          "Send your message instantly with reliable bulk voice solutions.",
        image: bulkvoice,
      },
      {
        label: "Whatsapp Service",
        path: "/products/whatsapp-service",
        description:
          "Power your business instantly with reliable WhatsApp API...",
        image: whatsappservice,
      },
      {
        label: "Digital Marketing",
        path: "/products/digital-marketing",
        description:
          "Boost your brand instantly with reliable digital marketing...",
        image: digitalmarketing,
      },
      {
        label: "Whatsapp Chatbot",
        path: "/products/whats-chatbot",
        description:
          "Power your business instantly with reliable WhatsApp API...",
        image: whatsappchatbot,
      },

      {
        label: "Digital Automation",
        path: "/products/digital-auto",
        description:
          "Streamline your operations instantly with digital business...",
        image: digitalautomation,
      },
      {
        label: "Design Development",
        path: "/products/design-develop",
        description:
          "Transforming Visionary Concepts into Functional and Innovative...",
        image: designdevelopment,
      },
      {
        label: "Graphic Design",
        path: "/products/graphic-design",
        description:
          "Bringing Creative Concepts to Life with Artistic Precision and Visua...",
        image: graphicdesign,
      },
      {
        label: "Alert System",
        path: "/products/alert-system",
        description:
          "Stay informed instantly with our efficient miss call alert system.",
        image: alertsystem,
      },
      {
        label: "IVR System",
        path: "/products/ivr-system",
        description:
          "Automate interactions seamlessly with our efficient IV...",
        image: ivrsystem,
      },
      {
        label: "Bulk Email",
        path: "/products/bulk-email",
        description:
          "Reach your audience instantly with reliable bulk email solutions.",
        image: bulkemail,
      },
      {
        label: "Outdoor Marketing",
        path: "/products/outdoor-marketing",
        description:
          "Captivating Audiences with Strategic Outdoor Advertising...",
        image: outdoormarketing,
      },
    ],
  },
  {
    label: "Industries",
    submenu: [
      {
        label: "Hospital",
        path: "/industries/hospital",
        description:
          "Providing digital marketing, bulk SMS, and development services...",
        image: hospital,
      },
      {
        label: "Banking",
        path: "/industries/banking",
        description:
          "Our services drive innovation, efficiency, and growth in the...",
        image: banking,
      },
      {
        label: "Insurance",
        path: "/industries/insurance",
        description:
          "Our services enhance efficiency, innovation, and growth in the...",
        image: insurance,
      },
      {
        label: "Finance",
        path: "/industries/finance",
        description:
          "Our services drive growth, efficiency, and innovation in the...",
        image: finance,
      },
      {
        label: "Real Estate",
        path: "/industries/real-estate",
        description:
          "Our services boost efficiency, growth, and innovation in the re...",
        image: realestate,
      },
      {
        label: "Travel",
        path: "/industries/travel",
        description:
          "Providing digital marketing, bulk SMS, and development service...",
        image: travel,
      },
      {
        label: "Ecommerce",
        path: "/industries/ecommerce",
        description:
          "Our services drive growth, efficiency, and innovation in the...",
        image: ecommerce,
      },
      {
        label: "Education",
        path: "/industries/education",
        description:
          "Providing digital marketing, bulk SMS, and development services...",
        image: education,
      },
      {
        label: "Automobile",
        path: "/industries/automobile",
        description:
          "Our services drive innovation, efficiency, and growth in the...",
        image: automobile,
      },
      {
        label: "Entertainment",
        path: "/industries/entertainment",
        description:
          "Our services fuel creativity, growth, and innovation in the...",
        image: entertainment,
      },
      {
        label: "Broadcasting",
        path: "/industries/broadcasting",
        description:
          "Our services enhance efficiency, growth, and innovation in the...",
        image: brodcasting,
      },
      {
        label: "Fitness",
        path: "/industries/fitness",
        description:
          "Build fitness platforms, send wellness tips, and promote...",
        image: fitness,
      },
    ],
  },
  {
    label: "Resources",
    submenu: [
      {
        label: "Career",
        path: "/resources/career",
        description:
          "a profession or occupation that someone pursues as their life's work, or a person's overall course of action through life",
        image: career,
      },
      {
        label: "Blog",
        path: "/resources/blog",
        description:
          "a profession or occupation that someone pursues as their life's work, or a person's overall course of action through life",
        image: blog,
      },
      {
        label: "How To Guide",
        path: "/resources/how-to-guide",
        description:
          "a profession or occupation that someone pursues as their life's work, or a person's overall course of action through life",
        image: howtoguide,
      },
      {
        label: "FAQ",
        path: "/resources/faq",
        description:
          "a profession or occupation that someone pursues as their life's work, or a person's overall course of action through life",
        image: faq,
      },
    ],
  },

  {
    label: "Contact",
    path: "/contact",
  },
  {
    label: "AI Automation",
    path: "/ai-automation",
  },
  {
    label: "Internship",
    path: "/internship",
  },
  {
    label: "Login",
    path: "/login",
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState(clinics[0]);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleNavItemClick = (item, index) => {
    if (item.submenu) {
      toggleDropdown(index);
    } else {
      navigate(item.path);
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Set clinic based on current path
    if (location.pathname.includes("deolali")) {
      setSelectedClinic(clinics[0]);
    } else if (location.pathname.includes("nashik-road")) {
      setSelectedClinic(clinics[1]);
    }
  }, [location.pathname]);

  const primaryColor = "#0E7C7B";
  const accentColor = "#F9C74F";
  const [hidden, setHidden] = useState(false);
  return (
    <header className="relative z-50">
      {/* Main Navbar */}
      <nav
        className={`fixed w-full left-0 transition-all duration-300 z-[90] ${
          scrolled ? "bg-white shadow-md" : "bg-white/90 backdrop-blur-sm"
        } ${hidden ? "-translate-y-full md:translate-y-0" : "translate-y-0"}`}
        style={{ top: scrolled ? "-5px" : "0px" }}
      >
        <div className="container mx-auto py-3 px-4 pt-6">
          <div className="flex justify-between items-center">
            <div onClick={() => navigate("/")} className="cursor-pointer">
              <RichLogo />
            </div>
            <div className="flex flex-col justify-center items-end gap-2">
              {/* <div className="hidden my-4 md:flex items-center gap-6">
                <div className="text-gray-700 hover:text-[#0E7C7B] flex items-center gap-2 font-bold">
                  <div
                    className="border rounded-full p-3"
                    style={{ borderColor: primaryColor }}
                  >
                    <Mail size={16} style={{ color: primaryColor }} />
                  </div>
                  <div>
                    <p className="text-sm">Email Us</p>
                    <a
                      href="mailto:drjoshidental@gmail.com"
                      className="text-gray-700 hover:text-[#0E7C7B] text-xs"
                    >
                      drjoshidental@gmail.com
                    </a>
                  </div>
                </div>
                <div className="text-gray-700 hover:text-[#0E7C7B] flex items-center gap-2 font-bold">
                  <div
                    className="border rounded-full p-3"
                    style={{ borderColor: primaryColor }}
                  >
                    <Phone size={16} style={{ color: primaryColor }} />
                  </div>
                  <div>
                    <p className="text-sm">Call Us</p>
                    <a
                      href={`tel:${selectedClinic.phone.replace(/\s/g, "")}`}
                      className="text-gray-700 hover:text-[#0E7C7B] text-xs"
                    >
                      {selectedClinic.phone}
                      {selectedClinic.secondaryPhone &&
                        ` / ${selectedClinic.secondaryPhone}`}
                    </a>
                  </div>
                </div>
              </div> */}

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1 font-medium text-gray-800 relative">
                {navItems.map((item, index) => (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => item.submenu && setOpenDropdown(index)}
                    onMouseLeave={() => item.submenu && setOpenDropdown(null)}
                  >
                    <button
                      onClick={() => handleNavItemClick(item, index)}
                      className={`px-3 py-2 rounded-lg flex items-center gap-1 transition-all ${
                        openDropdown === index
                          ? `text-white bg-[#0E7C7B]`
                          : "hover:text-[#0E7C7B] hover:bg-teal-50"
                      }`}
                    >
                      {item.label}
                      {item.submenu && (
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${
                            openDropdown === index ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    {openDropdown === index && item.submenu && (
                      <div className="absolute top-full left-0 bg-white rounded-lg shadow-xl py-4 min-w-[700px] z-[120] border border-gray-200">
                        <div className="grid grid-cols-2 gap-4 px-4">
                          {item.submenu.map((subItem, subIndex) => (
                            <div
                              key={subIndex}
                              onClick={() => {
                                navigate(subItem.path);
                                setOpenDropdown(null);
                              }}
                              className="p-3 text-gray-700 cursor-pointer transition-all hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200"
                            >
                              <div className="flex items-start gap-3">
                                {/* Service Image */}
                                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                                  <img
                                    src={subItem.image}
                                    alt={subItem.label}
                                    className="w-8 h-8 object-contain"
                                    onError={(e) => {
                                      e.target.style.display = "none";
                                      e.target.nextSibling.style.display =
                                        "flex";
                                    }}
                                  />
                                  {/* Fallback if image fails to load */}
                                  <div className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center hidden">
                                    <span className="text-xs font-medium text-gray-500">
                                      {subItem.label.charAt(0)}
                                    </span>
                                  </div>
                                </div>

                                {/* Text Content */}
                                <div className="flex-1 min-w-0">
                                  <h3 className="font-semibold text-gray-900 text-sm mb-1 leading-tight">
                                    {subItem.label}
                                  </h3>
                                  <p className="text-xs text-gray-600 leading-tight">
                                    {subItem.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* CTA Button */}
                {/* <button
                  onClick={() => navigate("/contact")}
                  className="ml-2 px-4 py-2 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center text-sm"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Calendar size={16} className="mr-2" />
                  Book Appointment
                </button> */}
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button
                  onClick={toggleMenu}
                  className="text-gray-800 hover:text-[#0E7C7B] p-2 transition-colors"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed top-0 right-0 w-full max-w-sm h-full bg-white z-[110] shadow-xl p-6 space-y-4 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div onClick={() => navigate("/")} className="cursor-pointer">
              <RichLogo />
            </div>
            <button
              onClick={toggleMenu}
              className="text-gray-800 hover:text-[#0E7C7B] p-2"
            >
              <X size={28} />
            </button>
          </div>

          <div className="space-y-2">
            {navItems.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => handleNavItemClick(item, index)}
                  className={`w-full text-left font-medium text-gray-800 py-3 flex justify-between items-center ${
                    item.submenu ? "" : "hover:text-[#0E7C7B]"
                  }`}
                >
                  <div className="flex items-center">{item.label}</div>
                  {item.submenu && (
                    <ChevronDown
                      size={20}
                      className={`transition-transform ${
                        openDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>
                {/* Mobile Submenu */}
                {item.submenu && openDropdown === index && (
                  <div className="ml-4 space-y-2 mb-2">
                    {item.submenu.map((sub, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          navigate(sub.path);
                          setIsMenuOpen(false);
                        }}
                        className="pl-3 py-2 text-gray-700 hover:text-[#0E7C7B] cursor-pointer flex items-center"
                      >
                        <span style={{ color: primaryColor }} className="mr-2">
                          •
                        </span>
                        {sub.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile CTA Button */}
            {/* <button
              onClick={() => {
                navigate("/contact");
                setIsMenuOpen(false);
              }}
              className="w-full mt-4 px-4 py-3 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center"
              style={{ backgroundColor: primaryColor }}
            >
              <Calendar size={18} className="mr-2" />
              Book Appointment
            </button> */}
          </div>

          {/* Mobile Contact Info */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="mailto:drjoshidental@gmail.com"
                className="text-gray-700 hover:text-[#0E7C7B] flex items-center"
              >
                <Mail size={16} className="mr-2" />
                drjoshidental@gmail.com
              </a>
              <a
                href={`tel:${selectedClinic.phone.replace(/\s/g, "")}`}
                className="text-gray-700 hover:text-[#0E7C7B] flex items-center"
              >
                <Phone size={16} className="mr-2" />
                {selectedClinic.phone}
                {selectedClinic.secondaryPhone &&
                  ` / ${selectedClinic.secondaryPhone}`}
              </a>
              <div className="text-gray-700 flex items-start">
                <MapPin size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{selectedClinic.address}</span>
              </div>
              <div className="text-gray-700 flex items-center">
                <Clock size={16} className="mr-2" />
                {selectedClinic.hours}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
