// Practice Area Details Database
const practiceDetails = {
  corporate: {
    title: "Corporate & Business Law",
    tagline: "Securing growth and mitigating corporate risk.",
    desc: "Aman Law Firm represents enterprise operations, private equity funds, and venture-backed startups through all phases of their lifecycle. From structuring complex corporate reorganizations to litigating shareholder disputes, we protect commercial interests with meticulous legal designs.",
    sections: [
      {
        header: "Core Practice Domains",
        items: [
          "Mergers, Acquisitions, and Corporate Dispositions (M&A)",
          "Venture Capital, Seed Funding, and Private Placements",
          "Executive Compensation Packages and Partnership Agreements",
          "SEC Compliance, Corporate Governance, and Board Auditing",
          "Commercial Intellectual Property Licensing Structures"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "Defense against $25M Corporate Tort Claims",
          details: "Successfully defended a mid-market technology manufacturer against claims of predatory business tactics and breach of non-compete agreements. Secured a complete dismissal of claims in state Supreme Court."
        }
      }
    ]
  },
  criminal: {
    title: "Criminal Defense & Investigations",
    tagline: "Unyielding defense when constitutional rights are on the line.",
    desc: "Our trial defense team handles high-stakes criminal allegations at both state and federal levels. We specialize in white-collar defense, corporate fraud investigations, and pre-indictment negotiations to ensure our clients maintain their liberty, reputation, and assets.",
    sections: [
      {
        header: "Specializations",
        items: [
          "Federal White-Collar Fraud & Racketeering (RICO)",
          "Securities Fraud, Insider Trading, and SEC Investigations",
          "Government Audits and Compliance Inquiry Defense",
          "State Felony Crimes & Trial Defense",
          "Appellate Defenses & Post-Conviction Relief"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "Federal Embezzlement Charge Dismissal",
          details: "Represented a Chief Financial Officer accused of embezzling $4.2M from a logistics enterprise. After showing fatal errors in the federal audit methodology, the Department of Justice dropped all counts prior to trial."
        }
      }
    ]
  },
  litigation: {
    title: "Civil & Commercial Litigation",
    tagline: "Aggressive courtroom advocacy for complex disputes.",
    desc: "We approach litigation under the principle that trial-readiness is the strongest leverage. Our seasoned litigators prosecute and defend commercial cases, partnership dissolutions, and breach of contracts in state and federal courts with tactical intensity.",
    sections: [
      {
        header: "Litigation Focus",
        items: [
          "High-Value Breach of Contract Claims",
          "Shareholder and Partnership Dissolution Actions",
          "Commercial Fraud and Business Torts Prosecution",
          "Injunctions and Temporary Restraining Orders (TROs)",
          "Class Action Defense & Commercial Liability representation"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "$8.2M Bench Verdict in Partnership Breach",
          details: "Represented a co-founder of a medical device venture in a lawsuit for breach of fiduciary duties and asset diversion. Following a 9-day trial, the court awarded our client $8.2M in compensatory and punitive damages."
        }
      }
    ]
  },
  realestate: {
    title: "Real Estate & Property Law",
    tagline: "Structuring transactions and resolving land disputes.",
    desc: "Aman Law Firm provides comprehensive legal counsel on commercial property transactions, zoning appeals, construction disputes, and leasing arrangements. We serve developers, investment groups, and landlords in securing commercial assets.",
    sections: [
      {
        header: "Services Offered",
        items: [
          "Commercial Real Estate Purchase & Sale Transactions",
          "Zoning, Variances, and Municipal Approvals",
          "Commercial Landlord-Tenant Leasing and Eviction Actions",
          "Construction Lien Claims, Defect Trials, and Delay Disputes",
          "Property Title Clearances and Boundary Litigations"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "Approval of $45M Mixed-Use Development Variance",
          details: "Successfully appealed a municipal zoning denial for a luxury residential and retail tower. Obtained full planning commission variances, enabling construction project launch."
        }
      }
    ]
  },
  ip: {
    title: "Intellectual Property Protection",
    tagline: "Defending innovation and brand value.",
    desc: "Innovation is the lifeblood of modern enterprise. Our intellectual property team helps clients prosecute patent filings, secure trademarks, enforce copyrights, and litigate trade secret misappropriations to safeguard competitive advantages.",
    sections: [
      {
        header: "IP Services",
        items: [
          "USPTO Patent Application and Prosecution",
          "Trademark Clearance Searches and Registrations",
          "Copyright Portfolio Protection and Licensing Agreements",
          "Trade Secret Protections and Non-Disclosure Auditing",
          "Patent and Trademark Infringement Court Actions"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "Permanent Injunction Against Trademark infringer",
          details: "Secured a federal injunction and $1.2M statutory damages award against a counterfeit manufacturer violating our client's registered trademarks."
        }
      }
    ]
  },
  family: {
    title: "Family & Estate Planning",
    tagline: "Protecting family interests and multi-generational wealth.",
    desc: "We offer discrete, highly structured legal advisory services for high-net-worth individuals navigating complex family transitions or wealth management plans. We craft detailed trusts, pre-nuptial arrangements, and asset protection schemes.",
    sections: [
      {
        header: "Areas of Focus",
        items: [
          "High-Asset Matrimonial Dissolution (Divorce)",
          "Child Custody Disputes & Interstate Jurisdictions",
          "Asset Protections and Family Limited Partnerships",
          "Revocable Trusts, Wills, and Generational Wealth Transfers",
          "Pre-nuptial and Post-nuptial Legal Agreements"
        ]
      },
      {
        header: "Representative Case Wins",
        case: {
          title: "Custody and Asset Award for Technology Founder",
          details: "Represented a technology founder in a complex divorce involving equity evaluations and cross-border child custody. Secured sole custody of minors and preserved 85% of founder stock options."
        }
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initStatsCounter();
  initTestimonialSlider();
  initFaqAccordion();
  initBookingForm();
  initMobileNav();
});

/* ==========================================================================
   Header & Navbar Logic
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightActiveLink();
  });
  
  // Highlight active link based on section view
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  
  function highlightActiveLink() {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 120; // offset header height
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' && scrollPos < sections[0].offsetTop) {
        link.classList.add('active');
      } else if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }
}

function initMobileNav() {
  const toggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');
  
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    toggle.classList.toggle('active');
    
    // Animate hamburger lines
    const spans = toggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'translateY(8px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
  
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

/* ==========================================================================
   Intersection Observer Stats Counter
   ========================================================================== */
function initStatsCounter() {
  const statElements = document.querySelectorAll('.stat-number');
  
  const observerOptions = {
    root: null,
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute('data-target'));
        animateNumber(target, targetVal);
        obs.unobserve(target);
      }
    });
  }, observerOptions);
  
  statElements.forEach(el => observer.observe(el));
  
  function animateNumber(element, target) {
    let count = 0;
    const duration = 1500; // ms
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = Math.round(duration / frameRate);
    const step = target / totalFrames;
    
    const counter = setInterval(() => {
      count += step;
      if (count >= target) {
        clearInterval(counter);
        // Format final representation
        if (target === 98) {
          element.textContent = '98%';
        } else if (target === 15) {
          element.textContent = '15+';
        } else if (target === 500) {
          element.textContent = '500+';
        } else if (target === 45) {
          element.textContent = '$50M+';
        } else {
          element.textContent = target;
        }
      } else {
        if (target === 45) {
          element.textContent = `$${Math.floor(count)}M+`;
        } else if (target === 98) {
          element.textContent = `${Math.floor(count)}%`;
        } else if (target === 500 || target === 15) {
          element.textContent = `${Math.floor(count)}+`;
        } else {
          element.textContent = Math.floor(count);
        }
      }
    }, frameRate);
  }
}

/* ==========================================================================
   Practice Area Drawer Control
   ========================================================================== */
window.openDrawer = function(areaKey) {
  const drawer = document.getElementById('detail-drawer');
  const body = document.getElementById('drawer-body');
  const data = practiceDetails[areaKey];
  
  if (!data) return;
  
  let sectionsHTML = '';
  data.sections.forEach(sec => {
    if (sec.items) {
      sectionsHTML += `
        <h4 class="drawer-header-section">${sec.header}</h4>
        <ul class="drawer-list">
          ${sec.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
      `;
    } else if (sec.case) {
      sectionsHTML += `
        <h4 class="drawer-header-section">${sec.header}</h4>
        <div class="drawer-case">
          <h4>${sec.case.title}</h4>
          <p>${sec.case.details}</p>
        </div>
      `;
    }
  });
  
  body.innerHTML = `
    <h3 class="drawer-title">${data.title}</h3>
    <span class="drawer-subtitle">${data.tagline}</span>
    <p class="drawer-desc">${data.desc}</p>
    ${sectionsHTML}
    <a href="#consultation" class="btn btn-gold btn-full text-center" onclick="closeDrawer()">Request Case Analysis</a>
  `;
  
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scrolling
};

window.closeDrawer = function() {
  const drawer = document.getElementById('detail-drawer');
  drawer.classList.remove('open');
  document.body.style.overflow = '';
};

/* ==========================================================================
   Testimonial Slider Control
   ========================================================================== */
let currentSlide = 0;
let slideInterval;

function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  const nextBtn = document.querySelector('.next-btn');
  const prevBtn = document.querySelector('.prev-btn');
  
  if (slides.length === 0) return;
  
  // Controls
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    resetAutoplay();
  });
  
  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    resetAutoplay();
  });
  
  // Autoplay
  startAutoplay();
  
  function startAutoplay() {
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000);
  }
  
  function resetAutoplay() {
    clearInterval(slideInterval);
    startAutoplay();
  }
}

window.goToSlide = function(index) {
  showSlide(index);
};

function showSlide(index) {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  
  currentSlide = (index + slides.length) % slides.length;
  
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

/* ==========================================================================
   FAQ Accordion Panel Control
   ========================================================================== */
function initFaqAccordion() {
  const questions = document.querySelectorAll('.faq-question');
  
  questions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentNode;
      const answer = item.querySelector('.faq-answer');
      const isAlreadyActive = item.classList.contains('active');
      
      // Close other accordion items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });
      
      if (!isAlreadyActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* ==========================================================================
   Booking & Consultation Scheduler Storage
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const refText = document.getElementById('booking-ref-id');
  
  // Prevent past dates from being selectable
  const dateInput = document.getElementById('booking-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Extract inputs
    const name = document.getElementById('client-name').value.trim();
    const email = document.getElementById('client-email').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const category = document.getElementById('case-category').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const details = document.getElementById('case-details').value.trim();
    
    // Generate Booking reference ID
    const refNum = Math.floor(1000 + Math.random() * 9000);
    const refId = `ALF-2026-${refNum}`;
    
    const booking = {
      id: refId,
      name,
      email,
      phone,
      category,
      date,
      time,
      details,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    // Fetch and Append to LocalStorage
    let bookings = [];
    try {
      const stored = localStorage.getItem('aman_law_consultations');
      bookings = stored ? JSON.parse(stored) : [];
    } catch(err) {
      bookings = [];
    }
    
    bookings.push(booking);
    localStorage.setItem('aman_law_consultations', JSON.stringify(bookings));
    
    // Display Modal & Clear Form
    refText.textContent = refId;
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    form.reset();
  });
}

window.closeModal = function() {
  const modal = document.getElementById('success-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
};
