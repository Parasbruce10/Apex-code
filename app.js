// UPDATED LOOPING TYPEWRITER COMPONENT
const TypewriterText = ({ texts, speed = 40, delay = 2000 }) => {
    const [textIndex, setTextIndex] = React.useState(0);
    const [displayText, setDisplayText] = React.useState('');
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        let timer;
        const currentFullText = texts[textIndex];

        if (!isDeleting) {
            // Text Type Ho Raha Hai
            timer = setTimeout(() => {
                setDisplayText(currentFullText.substring(0, displayText.length + 1));
            }, speed);

            // Jab Poori Line Type Ho Jaye, Toh Pause Karein Phir Delete Shuru Karein
            if (displayText === currentFullText) {
                clearTimeout(timer);
                timer = setTimeout(() => setIsDeleting(true), delay);
            }
        } else {
            // Text Delete Ho Raha Hai
            timer = setTimeout(() => {
                setDisplayText(currentFullText.substring(0, displayText.length - 1));
            }, speed / 2); // Deleting speed thodi tez rakhi hai

            // Jab Poori Line Khali Ho Jaye, Toh Agli Line Par Switch Karein
            if (displayText === '') {
                setIsDeleting(false);
                setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
            }
        }

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, textIndex, texts, speed, delay]);

    return React.createElement(React.Fragment, null,
        displayText,
        React.createElement('span', { className: 'blinking-cursor' }, '|')
    );
};

// ✨ NAYA COUNTER COMPONENT (Premium Number Animation Ke Liye)
const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
    const [count, setCount] = React.useState(0);
    const [hasStarted, setHasStarted] = React.useState(false);
    const ref = React.useRef(null);

    React.useEffect(() => {
        // Scroll hone par animation start karne ke liye
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setHasStarted(true);
                observer.disconnect();
            }
        }, { threshold: 0.3 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    React.useEffect(() => {
        if (!hasStarted) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Smooth easing effect
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeProgress * end));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [end, duration, hasStarted]);

    return React.createElement('span', { ref: ref }, count + suffix);
};
// ❓ Collapsible FAQ Item Component
// ❓ Collapsible FAQ Item Component
const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const contentRef = React.useRef(null);

    return React.createElement('div', {
        style: {
            background: 'rgba(255, 255, 255, 0.03)',
            border: isOpen ? '1px solid rgba(0, 255, 204, 0.35)' : '1px solid rgba(255, 255, 255, 0.09)',
            borderRadius: '12px',
            padding: '20px 24px',
            cursor: 'pointer',
            transition: 'border-color 0.25s ease, background 0.25s ease'
        },
        onClick: () => setIsOpen(!isOpen)
    }, [
        React.createElement('div', {
            key: 'header',
            style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px'
            }
        }, [
            React.createElement('span', {
                key: 'q',
                style: {
                    fontSize: '0.98rem',
                    fontWeight: '500',
                    color: '#fff',
                    lineHeight: '1.4'
                }
            }, question),
            React.createElement('svg', {
                key: 'arrow',
                width: '18',
                height: '18',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: isOpen ? '#00ffcc' : '#9aa0ad',
                strokeWidth: '2',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                style: {
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease, stroke 0.25s ease'
                }
            }, React.createElement('polyline', { points: '6 9 12 15 18 9' }))
        ]),
        React.createElement('div', {
            key: 'answer',
            ref: contentRef,
            style: {
                maxHeight: isOpen && contentRef.current ? contentRef.current.scrollHeight + 'px' : '0px',
                overflow: 'hidden',
                transition: 'max-height 0.3s ease'
            }
        }, React.createElement('p', {
            style: {
                marginTop: '12px',
                marginBottom: '0',
                color: '#9aa0ad',
                fontSize: '0.88rem',
                lineHeight: '1.6',
                whiteSpace: 'pre-line'
            }
        }, answer))
    ]);
};

// Main 10 Questions Wrapper
const TopFAQSection = () => {
    const faqs = [
        { question: "What services does Apex Code provide?", answer: "We build custom code-based websites (React + Python/Flask), professional WordPress sites, on-page and technical SEO optimization, and ad monetization setups using AdSense, Adsterra, or Monetag." },
        { question: "How do I get started with a project?", answer: "Just fill out the project details form on our site. Tell us what you need and our team will reach out to discuss the right plan, timeline, and pricing for you." },
        { question: "Do you build custom-coded sites or just WordPress?", answer: "Both. We offer fully custom React/Flask websites for performance-critical projects, plus WordPress builds for clients who want an easy-to-manage CMS." },
        { question: "Are your websites mobile responsive?", answer: "Yes. Every plan we offer, Basic, Standard, or Premium, is built with fluid layouts that scale cleanly from desktop screens down to mobile devices." },
        { question: "Do you offer SEO optimization for websites?", answer: "Yes, we have dedicated SEO plans covering on-page optimization, technical audits, keyword strategy, and structured data to help improve your Google ranking." },
        { question: "Can you help monetize my website with ads?", answer: "Yes, we set up AdSense, Adsterra, or Monetag ad placements designed for strong revenue without hurting your site's user experience or load speed." },
        { question: "What payment methods do you accept?", answer: "We support Sadapay, Raqami, Jazzcash, HBL Bank, UBL Bank, Meezan Bank, NayaPay, Easypaisa, and standard corporate bank transfers for project payments." },
        { question: "How long does a project take to complete?", answer: "It depends on the plan. Basic builds have a quick turnaround, while Standard and Premium plans with database integration or enterprise architecture take longer based on scope." },
        {
            question: "What happens if my website crashes after launch?",
            answer: "We provide 6 months of free technical support and crash warranty. If any technical issue, bug, or website crash occurs within this period, our team will fix it immediately at no extra cost."
        },
        {
            question: "Do you require an advance payment to start the project?",
            answer: "Yes, we require a 50% advance payment to initiate the project. The remaining 50% is payable once the project is fully completed, tested, and approved by you before launch."
        },
        { question: "Who owns the website once it's finished?", answer: "Full ownership transfers to you once payment is completed. Reusing or redistributing our proprietary framework themes without authorization is not permitted." },
        { question: "Do you offer revisions or support after launch?", answer: "Custom development revisions follow the written scope agreed at project start. Pre-built website-for-sale purchases are final, so we recommend reviewing the live preview carefully before booking." }
    ];

    return React.createElement('div', {
        style: {
            width: '100%',
            maxWidth: '900px',
            margin: '0 auto 30px auto'
        }
    }, [
        React.createElement('div', {
            key: 'divider-top',
            style: {
                width: '120px',
                height: '2px',
                margin: '0 auto 18px auto',
                background: 'linear-gradient(90deg, transparent, #00ffcc, transparent)'
            }
        }),
        React.createElement('h3', {
            key: 'title',
            style: { color: '#00ffcc', fontSize: '1.2rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center' }
        }, "Pre-Project Knowledge Base"),
        React.createElement('div', {
            key: 'grid',
            style: {
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px'
            }
        }, faqs.map((faq, i) => React.createElement(FAQItem, { key: i, question: faq.question, answer: faq.answer })))

    ]);
};

// 🖼️ INFINITE ZOOM ENGINEERING SLIDER (Mobile Responsive + Built-in CSS)
// 🖼️ 3-CARD CENTER FOCUS ZOOM + BACKGROUND BLUR INFINITE SLIDER
const EngineeringSlider = () => {
    const baseSlides = [
        {
            tag: 'Custom Codebase',
            title: 'Full-Stack Web Development',
            img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80'
        },
        {
            tag: 'E-Commerce',
            title: 'Shopify Storefront Architecture',
            img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80'
        },
        {
            tag: 'CMS & Scalability',
            title: 'Custom WordPress Platforms',
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80'
        },
        {
            tag: 'Monetization',
            title: 'Google AdSense & Revenue Setup',
            img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'
        },
        {
            tag: 'Creative Production',
            title: 'Asera & Video Montage Editing',
            img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80'
        }
    ];

    // Seamless infinite loop ke liye shuru ke 3 slides aakhir mein clone kiye hain
    const slides = [...baseSlides, ...baseSlides.slice(0, 3)];

    const [index, setIndex] = React.useState(0);
    const [isTransitioning, setIsTransitioning] = React.useState(true);
    const [visibleCount, setVisibleCount] = React.useState(window.innerWidth <= 768 ? 1 : 3);

    React.useEffect(() => {
        const handleResize = () => {
            setVisibleCount(window.innerWidth <= 768 ? 1 : 3);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Har 3 second baad 1-by-1 slide hoga
    React.useEffect(() => {
        const timer = setInterval(() => {
            setIsTransitioning(true);
            setIndex((prev) => prev + 1);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    // Infinite loop reset bina jhatke ke
    React.useEffect(() => {
        if (index === baseSlides.length) {
            const resetTimer = setTimeout(() => {
                setIsTransitioning(false);
                setIndex(0);
            }, 700);
            return () => clearTimeout(resetTimer);
        }
    }, [index, baseSlides.length]);

    // Desktop par Center wala card (index + 1) aur Mobile par current card (index) active hoga
    const activeFocusIndex = visibleCount === 3 ? index + 1 : index;

    const sliderStyles = `
        .apex-row-slider-container {
            width: 100%;
            max-width: 1180px;
            margin: 0 auto 55px auto;
            overflow: hidden;
            padding: 35px 0; /* Upar niche extra jagah taake bara card kate nahi */
            box-sizing: border-box;
        }
        .apex-row-track {
            display: flex;
            align-items: center;
            width: 100%;
        }
        .apex-row-card-slot {
            flex: 0 0 33.3333%;
            max-width: 33.3333%;
            padding: 0 12px;
            box-sizing: border-box;
            transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1), z-index 0.3s;
        }
        /* Active card bahar nikal kar bara hoga */
        .apex-row-card-slot.is-focused {
            transform: scale(1.12);
            z-index: 10;
        }
        /* Side/Peeche wale cards thore chote aur peeche dabe hue lagenge */
        .apex-row-card-slot.is-blurred {
            transform: scale(0.90);
            z-index: 1;
        }
        .apex-row-card {
            position: relative;
            height: 310px;
            border-radius: 22px;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: #0a0b12;
            transition: all 0.7s ease;
        }
        /* Peeche wale cards ki image blur aur dim hogi */
        .apex-row-card-slot.is-blurred .apex-row-card {
            filter: blur(3.5px) brightness(0.45);
            opacity: 0.75;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        /* Samne wala active card bilkul crystal clear + neon glow */
        .apex-row-card-slot.is-focused .apex-row-card {
            filter: blur(0px) brightness(1);
            opacity: 1;
            border-color: rgba(0, 242, 254, 0.65);
            box-shadow: 0 25px 55px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 242, 254, 0.3);
        }
        .apex-row-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transform: scale(1);
            transition: transform 2.8s ease-out;
        }
        /* Active card ke andar ki image bhi smoothly zoom-in hogi */
        .apex-row-card-slot.is-focused .apex-row-card img {
            transform: scale(1.16);
        }
        .apex-row-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(6, 7, 12, 0.95) 0%, rgba(6, 7, 12, 0.2) 60%, transparent 100%);
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            align-items: flex-start;
            padding: 22px;
            text-align: left;
        }
        .apex-row-tag {
            background: rgba(0, 242, 254, 0.15);
            border: 1px solid rgba(0, 242, 254, 0.45);
            color: #00f2fe;
            padding: 4px 12px;
            border-radius: 50px;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            margin-bottom: 6px;
            backdrop-filter: blur(6px);
        }
        .apex-row-title {
            color: #fff;
            font-size: 1.12rem;
            font-weight: 800;
            margin: 0;
            line-height: 1.3;
        }

        /* 📱 MOBILE RESPONSIVE: 1 Card clean & sharp */
        @media (max-width: 768px) {
            .apex-row-slider-container {
                margin: 0 auto 30px auto !important;
                padding: 12px 10px !important;
            }
            .apex-row-card-slot {
                flex: 0 0 100% !important;
                max-width: 100% !important;
                padding: 0 6px !important;
            }
            .apex-row-card-slot.is-focused {
                transform: scale(1.02) !important;
            }
            .apex-row-card {
                height: 225px !important;
                border-radius: 16px !important;
            }
            .apex-row-card-overlay {
                padding: 15px !important;
            }
            .apex-row-tag {
                font-size: 0.62rem !important;
                padding: 3px 9px !important;
            }
            .apex-row-title {
                font-size: 0.98rem !important;
            }
        }
    `;

    const slidePercentage = 100 / visibleCount;

    return React.createElement(
        'div',
        { className: 'apex-row-slider-container' },
        React.createElement('style', null, sliderStyles),
        React.createElement(
            'div',
            {
                className: 'apex-row-track',
                style: {
                    transform: `translateX(-${index * slidePercentage}%)`,
                    transition: isTransitioning ? 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
                }
            },
            slides.map((slide, i) => {
                const isFocused = i === activeFocusIndex;
                return React.createElement(
                    'div',
                    {
                        key: i,
                        className: `apex-row-card-slot ${isFocused ? 'is-focused' : 'is-blurred'}`
                    },
                    React.createElement(
                        'div',
                        { className: 'apex-row-card' },
                        React.createElement('img', { src: slide.img, alt: slide.title }),
                        React.createElement(
                            'div',
                            { className: 'apex-row-card-overlay' },
                            React.createElement('span', { className: 'apex-row-tag' }, slide.tag),
                            React.createElement('h3', { className: 'apex-row-title' }, slide.title)
                        )
                    )
                );
            })
        )
    );
};

// 🌟 1. WEBSITE SALE DETAILS ARRAY (Online Images & English Details)
const websiteSaleDetails = [
    {
        title: "01 / Ultra-Fast Performance & Clean Code",
        desc: "Built with modern frameworks ensuring lightning-fast load times. Zero bloatware, highly optimized for maximum speed and user retention. Your users will experience instant page transitions.",
        img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "02 / Fully Responsive & Mobile Optimized",
        desc: "Fluid layouts that adapt perfectly to any screen size. Whether on a desktop, tablet, or smartphone, your audience gets a flawless, app-like experience without layout shifts.",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "03 / Advanced SEO & High Ranking Ready",
        desc: "Programmatically structured for search engines. Includes semantic HTML, meta tags, and fast rendering architectures to help you rank on the first page of Google organically.",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "04 / Integrated Monetization & Ads Placement",
        desc: "Strategically placed ad zones ready for Google AdSense, Adsterra, or Monetag. Turn your traffic into a steady revenue stream effortlessly without ruining the user experience.",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "05 / Secure Admin Panel & Easy Management",
        desc: "Take full control with a powerful, secure backend architecture. Easily manage content, track real-time analytics, and update your site effortlessly with enterprise-grade security.",
        img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80"
    }
];

// 🌟 2. RENDER LOGIC (Zigzag Layout with Premium CSS)
const renderSaleDetailsBlocks = () => {
    return React.createElement('div', {
        style: {
            marginTop: '80px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '60px',
            width: '100%'
        }
    },
        React.createElement('h2', {
            style: {
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '50px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #fff, #00f2fe)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }
        }, 'Why Choose Our Premium Websites?'),

        React.createElement('div', {
            style: { display: 'flex', flexDirection: 'column', gap: '30px' }
        },
            websiteSaleDetails.map((detail, index) => {
                const isEven = index % 2 === 0; // Zigzag logic (Left-Right)
                return React.createElement('div', {
                    key: index,
                    style: {
                        display: 'flex',
                        flexDirection: isEven ? 'row' : 'row-reverse', // Image kabhi left, kabhi right
                        flexWrap: 'wrap',
                        gap: '40px',
                        alignItems: 'center',
                        background: 'rgba(255, 255, 255, 0.02)',
                        padding: '30px',
                        borderRadius: '24px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
                    }
                },
                    // Image Section
                    React.createElement('div', { style: { flex: '1 1 300px' } },
                        React.createElement('img', {
                            src: detail.img,
                            alt: detail.title,
                            style: {
                                width: '100%',
                                borderRadius: '16px',
                                boxShadow: isEven ? '0 10px 30px rgba(0, 242, 254, 0.15)' : '0 10px 30px rgba(255, 0, 128, 0.15)',
                                display: 'block',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }
                        })
                    ),
                    // Text Section
                    React.createElement('div', { style: { flex: '1 1 350px' } },
                        React.createElement('h3', {
                            style: {
                                color: isEven ? '#00f2fe' : '#ff0080', // Color toggle for premium feel
                                fontSize: '1.5rem',
                                marginBottom: '15px',
                                fontWeight: '800'
                            }
                        }, detail.title),
                        React.createElement('p', {
                            style: {
                                color: 'rgba(255, 255, 255, 0.7)',
                                fontSize: '1.05rem',
                                lineHeight: '1.7'
                            }
                        }, detail.desc)
                    )
                );
            })
        )
    );
};
// 🌟 1. AVAILABLE JOBS ARRAY (Online Images & Professional Details)
const availableJobsList = [
    {
        title: "01 / Front-End React Developer",
        desc: "Looking for an enthusiastic developer to build highly responsive web interfaces. You will work on creating dynamic components, managing state efficiently, and ensuring mobile-first layouts.",
        img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "02 / Software Engineering Internship",
        desc: "Kickstart your career with our hands-on software engineering program. Collaborate with senior devs on real-world projects. Location: Remote / Karachi.",
        img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "03 / Backend Developer (Python & Flask)",
        desc: "Join our core team to design and maintain robust APIs. You will work on Python-based algorithms, optimize server-side logic using Flask, and integrate with modern frontend frameworks.",
        img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "04 / AI & Machine Learning Engineer",
        desc: "Work on cutting-edge AI technologies, including text humanization models, LLM integrations, and intelligent detectors. Help bridge the gap between complex AI logic and user-friendly web apps.",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "05 / UI/UX Product Designer",
        desc: "Shape the visual identity of our next-generation web applications. Focus on user-centric design, creating wireframes, and delivering pixel-perfect prototypes for the development team.",
        img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=600&q=80"
    }
];

// 🌟 2. RENDER LOGIC FOR JOBS (Zigzag Layout with Neon Accents)
const renderAvailableJobsBlocks = () => {
    return React.createElement('div', {
        style: {
            marginTop: '80px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '60px',
            width: '100%'
        }
    },
        React.createElement('h2', {
            style: {
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '50px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #00ff87, #60efff)', // Greenish-blue neon for Jobs
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }
        }, 'Explore Open Opportunities'),

        React.createElement('div', {
            style: { display: 'flex', flexDirection: 'column', gap: '30px' }
        },
            availableJobsList.map((job, index) => {
                const isEven = index % 2 === 0;
                return React.createElement('div', {
                    key: index,
                    style: {
                        display: 'flex',
                        flexDirection: isEven ? 'row' : 'row-reverse', // Zigzag Layout
                        flexWrap: 'wrap',
                        gap: '40px',
                        alignItems: 'center',
                        background: 'rgba(255, 255, 255, 0.02)',
                        padding: '30px',
                        borderRadius: '24px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
                    }
                },
                    // Image Section
                    React.createElement('div', { style: { flex: '1 1 300px' } },
                        React.createElement('img', {
                            src: job.img,
                            alt: job.title,
                            style: {
                                width: '100%',
                                borderRadius: '16px',
                                boxShadow: isEven ? '0 10px 30px rgba(96, 239, 255, 0.15)' : '0 10px 30px rgba(0, 255, 135, 0.15)',
                                display: 'block',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }
                        })
                    ),
                    // Text Section
                    React.createElement('div', { style: { flex: '1 1 350px' } },
                        React.createElement('h3', {
                            style: {
                                color: isEven ? '#60efff' : '#00ff87', // Toggle neon green/blue
                                fontSize: '1.5rem',
                                marginBottom: '15px',
                                fontWeight: '800'
                            }
                        }, job.title),
                        React.createElement('p', {
                            style: {
                                color: 'rgba(255, 255, 255, 0.7)',
                                fontSize: '1.05rem',
                                lineHeight: '1.7',
                                marginBottom: '20px'
                            }
                        }, job.desc),
                        // Apply Now Button Mockup
                        React.createElement('button', {
                            style: {
                                background: 'transparent',
                                color: '#fff',
                                border: `1px solid ${isEven ? '#60efff' : '#00ff87'}`,
                                padding: '10px 24px',
                                borderRadius: '30px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                transition: 'all 0.3s ease',
                                boxShadow: `0 0 10px ${isEven ? 'rgba(96, 239, 255, 0.2)' : 'rgba(0, 255, 135, 0.2)'}`
                            }
                        }, 'Position Closed')
                    )
                );
            })
        )
    );
};


// NEW — isse pehle yeh poora block insert karo:

// 🔗 currentPage <-> URL helpers (Googlebot ko har page ka apna crawlable URL dene ke liye)
const pageToPath = (page) => (page === 'home' || page === '' ? '/' : '/' + page);
const pathToPage = (pathname) => {
    const clean = pathname.replace(/^\/+|\/+$/g, '');
    return clean === '' ? 'home' : clean;
};

// Sirf yeh pages Google ko index karne dena hai — baaki (admin, forms, thank-you) noindex rahenge
const INDEXABLE_PAGES = [
    'home', 'services', 'plans', 'wp-plans', 'seo-plans', 'ads-plans', 'portfolio-plans',
    'portfolio', 'about-us', 'privacy-policy', 'terms-conditions',
    'contact-us', 'websites-for-sale'
];
// 🔒 Yeh pages sirf isAdminLoggedIn === true hone par hi khulni chahiye
const ADMIN_ONLY_PAGES = [
    'admin-panel', 'update-password', 'employee-list',
    'upload-page', 'job-upload-form', 'website-upload-form'
];
// Har indexable page ka apna title + description
const PAGE_META = {
    'home': { title: 'Apex Code | Custom Web Development, WordPress & SEO Agency', desc: 'Apex Code builds custom React/Flask websites, WordPress sites, technical SEO, and ad monetization setups for businesses worldwide.' },
    'services': { title: 'Our Services | Apex Code', desc: 'Custom web development, WordPress design, SEO, and ad monetization services from Apex Code.' },
    'plans': { title: 'Pricing Plans | Apex Code', desc: "Compare Apex Code's Basic, Standard, and Premium website development plans." },
    'wp-plans': { title: 'WordPress Plans | Apex Code', desc: 'WordPress website design and development plans from Apex Code.' },
    'seo-plans': { title: 'SEO Plans | Apex Code', desc: 'On-page and technical SEO optimization plans from Apex Code.' },
    'ads-plans': { title: 'Ad Monetization Plans | Apex Code', desc: 'AdSense, Adsterra, and Monetag monetization setup plans from Apex Code.' },
    'portfolio': { title: 'Portfolio | Apex Code', desc: 'Past projects and live work delivered by the Apex Code team.' },
    'portfolio-plans': { title: 'Portfolio Plans | Apex Code', desc: 'Portfolio and personal showcase website design plans from Apex Code.' },
    'about-us': { title: 'About Us | Apex Code', desc: 'Apex Code is a digital service agency specializing in custom web development, WordPress design, and technical SEO.' },
    'privacy-policy': { title: 'Privacy Policy | Apex Code', desc: 'How Apex Code collects, uses, and protects your data.' },
    'terms-conditions': { title: 'Terms & Conditions | Apex Code', desc: "Terms and conditions for using Apex Code's services." },
    'contact-us': { title: 'Contact Us | Apex Code', desc: 'Get in touch with Apex Code to discuss your project.' },
    'websites-for-sale': { title: 'Websites For Sale | Apex Code', desc: 'Buy ready-made premium website templates and live web projects.' },
};

// Floating Contact Widget for WhatsApp & Email
// Upgraded Floating Contact Widget for WhatsApp & Email
// Premium Floating Contact Widget
// Dynamic Collapsible Floating Contact Widget
// Dynamic Collapsible Floating Contact Widget (Paras Special)
const FloatingContactWidget = () => {
    // Contact list open/close state
    const [isOpen, setIsOpen] = React.useState(false);

    // Chatbox open/close and messages states
    const [isChatOpen, setIsChatOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([
        { sender: 'bot', text: 'Hello! I am your Apex Code Assistant. How can I help you today? Feel free to ask me about our custom website pricing, professional services, or direct bookings!' }
    ]);
    const [input, setInput] = React.useState('');

    // Chat auto-scroll reference
    const chatEndRef = React.useRef(null);

    React.useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    // Enhanced English Smart Bot Logic
    const generateBotResponse = (userText) => {
        const text = userText.toLowerCase().trim();

        // 1. Greetings & Salutations
        if (
            text.includes('hi') ||
            text.includes('hello') ||
            text.includes('hey') ||
            text.includes('aoa') ||
            text.includes('salam') ||
            text.includes('helo') ||
            text.includes('greetings')
        ) {
            return "Hello and welcome to Apex Code! 👋 I am here to assist you. Ask me about our premium web development services, package pricing, or how to get started on your project!";
        }

        // 2. Pricing, Cost, & Budget Queries
        if (
            text.includes('price') ||
            text.includes('pricing') ||
            text.includes('rate') ||
            text.includes('cost') ||
            text.includes('pkr') ||
            text.includes('charges') ||
            text.includes('plan') ||
            text.includes('fee') ||
            text.includes('budget') ||
            text.includes('how much') ||
            text.includes('cheap') ||
            text.includes('expensive')
        ) {
            return "At Apex Code, we offer premium, budget-friendly web solutions tailored to scale your business:\n\n" +
                "• 💻 **Starter Package (from 15k PKR):** Perfect for essential business setups, single landing pages, and sleek portfolios.\n" +
                "• 🚀 **Standard Custom Site (15,000 to 50,000 PKR):** High-performance, fully custom multi-page React applications with tailored backend integrations.\n" +
                "• 📝 **WordPress & CMS Plans:** Easily manageable templates optimized for e-commerce, blogs, and fast turnarounds.\n" +
                "• 📈 **SEO & Ads Optimization:** Professional ad setup (AdSense, Monetag, Adsterra) & technical SEO audits to drive organic monetization.\n\n" +
                "Would you like us to draft a custom proposal and quote for your project?";
        }

        // 3. Services, Capabilities & Tech Stack Queries
        if (
            text.includes('service') ||
            text.includes('build') ||
            text.includes('develop') ||
            text.includes('website') ||
            text.includes('wordpress') ||
            text.includes('seo') ||
            text.includes('ads') ||
            text.includes('kaam') ||
            text.includes('work') ||
            text.includes('react') ||
            text.includes('flask') ||
            text.includes('app') ||
            text.includes('coder')
        ) {
            return "Apex Code delivers premium development and optimization services designed for growth:\n\n" +
                "1. **Custom Web Development:** Custom React frontend + Python/Flask backend apps tailored for high speeds and immersive UX.\n" +
                "2. **CMS (WordPress) Development:** Speed-optimized WordPress builds suited for portfolios, business blogs, or active e-commerce shops.\n" +
                "3. **Technical SEO Audits:** On-page structure optimization to guarantee indexability and ranking improvements on Google.\n" +
                "4. **Monetization Setup:** Expert configuration of high-conversion monetization strategies (Google AdSense, Adsterra, Monetag) without sacrificing site performance.\n\n" +
                "Which service aligns with your project goals?";
        }

        // 4. Team, Owner, & Company Info (Enhances trust!)
        if (
            text.includes('who are you') ||
            text.includes('owner') ||
            text.includes('founder') ||
            text.includes('ceo') ||
            text.includes('paras') ||
            text.includes('team') ||
            text.includes('company')
        ) {
            return "Apex Code is an elite digital development agency led by our Founder & CEO, Paras. We are a dedicated team of software engineers, UI/UX designers, and SEO experts passionate about turning complex ideas into high-converting digital products.";
        }

        // 5. Contact, Ordering, & Booking Queries
        if (
            text.includes('order') ||
            text.includes('book') ||
            text.includes('buy') ||
            text.includes('hire') ||
            text.includes('project') ||
            text.includes('contact') ||
            text.includes('rabta') ||
            text.includes('whatsapp') ||
            text.includes('email') ||
            text.includes('call') ||
            text.includes('phone')
        ) {
            return "Let's turn your vision into code! 🚀 You can reach out directly via our verified official channels:\n\n" +
                "💬 **WhatsApp Chat:** +92 342 1287734\n" +
                "📧 **Email:** book.apexcode@gmail.com\n\n" +
                "Alternatively, close this chat and use the WhatsApp/Email icons in the contact menu, or submit our contact form above, and our development team will connect with you within 24 hours!";
        }

        // 6. Default Fallback
        return "I apologize, I didn't quite catch that details. For custom quotes, technical queries, or to discuss your specific requirements, please connect with us directly:\n\n" +
            "📞 **WhatsApp/Call:** 03421287734\n" +
            "📧 **Email:** book.apexcode@gmail.com\n\n" +
            "Our team will be delighted to guide you further!";
    };

    const handleSend = (e) => {
        if (e) e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
        setInput('');

        // Simulated chatbot response delay
        setTimeout(() => {
            const reply = generateBotResponse(userMsg);
            setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
        }, 500);
    };

    // Chatbox modal structure
    const chatBoxElement = isChatOpen ? React.createElement('div', {
        key: 'chat-box',
        style: {
            position: 'fixed',
            bottom: '100px',
            right: '30px',
            width: '320px',
            height: '420px',
            background: 'rgba(15, 11, 28, 0.95)',
            border: '1px solid rgba(121, 40, 202, 0.4)',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(121, 40, 202, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 10000,
            fontFamily: "'Inter', sans-serif",
            overflow: 'hidden',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)'
        }
    }, [
        // Chat Header
        React.createElement('div', {
            key: 'chat-header',
            style: {
                background: 'linear-gradient(135deg, #7928ca, #00f2fe)',
                padding: '12px 16px',
                color: '#fff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontWeight: 'bold',
                fontSize: '0.95rem'
            }
        }, [
            React.createElement('span', { key: 'title', style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
                React.createElement('span', { key: 'dot', style: { width: '8px', height: '8px', background: '#00ffcc', borderRadius: '50%' } }),
                'Apex Chat Assistant'
            ]),
            React.createElement('button', {
                key: 'close-btn',
                onClick: () => setIsChatOpen(false),
                style: {
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '1.4rem',
                    padding: '0',
                    lineHeight: '1'
                }
            }, '×')
        ]),

        // Message List Container
        React.createElement('div', {
            key: 'chat-messages',
            style: {
                flex: '1',
                padding: '12px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                background: 'rgba(255, 255, 255, 0.02)'
            }
        }, [
            messages.map((msg, index) =>
                React.createElement('div', {
                    key: index,
                    style: {
                        alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        background: msg.sender === 'user' ? 'rgba(0, 242, 254, 0.15)' : 'rgba(121, 40, 202, 0.1)',
                        border: msg.sender === 'user' ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid rgba(121, 40, 202, 0.2)',
                        color: msg.sender === 'user' ? '#fff' : '#e0e0e0',
                        padding: '8px 12px',
                        borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                        maxWidth: '85%',
                        fontSize: '0.85rem',
                        lineHeight: '1.4',
                        whiteSpace: 'pre-line',
                        wordBreak: 'break-word'
                    }
                }, msg.text)
            ),
            React.createElement('div', { key: 'scroll-anchor', ref: chatEndRef })
        ]),

        // Send Input Form
        React.createElement('form', {
            key: 'chat-form',
            onSubmit: handleSend,
            style: {
                display: 'flex',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '8px'
            }
        }, [
            React.createElement('input', {
                key: 'chat-input',
                value: input,
                onChange: (e) => setInput(e.target.value),
                placeholder: 'Type your message...',
                style: {
                    flex: '1',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    color: '#fff',
                    padding: '8px 14px',
                    fontSize: '0.85rem',
                    outline: 'none'
                }
            }),
            React.createElement('button', {
                key: 'send-btn',
                type: 'submit',
                style: {
                    background: 'none',
                    border: 'none',
                    color: '#00f2fe',
                    fontWeight: 'bold',
                    padding: '0 10px 0 14px',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                }
            }, 'Send')
        ])
    ]) : null;

    return React.createElement(React.Fragment, null, [
        React.createElement('div', {
            key: 'contact-sidebar',
            className: `floating-contact-sidebar ${isOpen ? 'active' : ''}`
        }, [
            // 1. MAIN TRIGGER BUTTON
            React.createElement('button', {
                key: 'toggle-btn',
                onClick: () => setIsOpen(!isOpen),
                className: `floating-contact-trigger ${isOpen ? 'open' : ''}`,
                title: 'Contact Menu'
            },
                React.createElement('img', {
                    src: isOpen
                        ? 'https://cdn-icons-png.flaticon.com/512/2997/2997911.png'  // Close Icon
                        : 'https://img.icons8.com/3d-fluency/512/headset.png', // Premium 3D Chat Icon
                    alt: 'Toggle Contact'
                })
            ),

            // 2. WhatsApp Button
            React.createElement('a', {
                key: 'whatsapp-btn',
                href: 'https://wa.me/923421287734?text=Hello%20Team%20Apex%20Code,%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20web%20development%20project.%20Please%20let%20me%20know%20when%20you%20are%20available.',
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'floating-contact-btn whatsapp menu-item',
                title: 'Chat on WhatsApp'
            },
                React.createElement('img', {
                    src: 'https://img.icons8.com/3d-fluency/512/whatsapp.png',
                    alt: 'WhatsApp'
                })
            ),

            // 3. ✨ NEW CHATBOT BUTTON
            React.createElement('button', {
                key: 'chatbot-trigger-btn',
                onClick: () => {
                    setIsChatOpen(!isChatOpen);
                    setIsOpen(false);
                },
                className: 'floating-contact-btn chatbot menu-item',
                title: 'Apex ChatBot',
                style: {
                    background: 'linear-gradient(135deg, #7928ca, #00f2fe)',
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px',
                    boxShadow: '0 4px 15px rgba(121, 40, 202, 0.4)'
                }
            },
                React.createElement('img', {
                    src: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberMonkey', // Robot AI icon
                    alt: 'Chatbot',
                    style: { width: '100%', height: '100%' }
                })
            ),

            // 4. Email Button
            React.createElement('a', {
                key: 'email-btn',
                href: 'mailto:book.apexcode@gmail.com',
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'floating-contact-btn email menu-item',
                title: 'Send an Email'
            },
                React.createElement('img', {
                    src: 'https://img.icons8.com/3d-fluency/512/gmail.png',
                    alt: 'Email'
                })
            )
        ]),
        chatBoxElement
    ]);
};

// Yahan se aapka original code shuru ho raha hai
// const QuickKitApp = () => { ...
// JavaScript logic aur React dynamic element creation ek sath

const QuickKitApp = () => {
    const currentYear = 2026;
    const [currentPage, setCurrentPage] = React.useState(() => {
        const initialPage = pathToPage(window.location.pathname);
        const alreadyLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
        return (ADMIN_ONLY_PAGES.includes(initialPage) && !alreadyLoggedIn) ? 'admin-login' : initialPage;
    });
    const [sortBy, setSortBy] = React.useState('default');
    // A. State variables (Jo banners ka data store rakhenge)
    const [banners, setBanners] = React.useState([]);
    const [bannerToEdit, setBannerToEdit] = React.useState(null);

    // B. Server se Banners fetch karne ka function
    const fetchBanners = () => {
        fetch('https://hamzaparas-apex-code.hf.space/api/banners')
            .then(res => res.json())
            .then(data => { if (data.success) setBanners(data.banners); });
    };

    // Application load hone par banners load hon
    React.useEffect(() => {
        fetchBanners();
    }, []);

    // C. Banner submit (Create / Edit) ka logic
    const handleBannerFormSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', e.target.title.value);

        // Check karein file upload hui hai ya nahi
        if (e.target.imageFile.files[0]) {
            formData.append('image', e.target.imageFile.files[0]);
        }

        const isEditing = bannerToEdit !== null;
        const url = isEditing
            ? `https://hamzaparas-apex-code.hf.space/api/banners/${bannerToEdit.id}`
            : 'https://hamzaparas-apex-code.hf.space/api/banners';

        fetch(url, {
            method: isEditing ? 'PUT' : 'POST',
            body: formData // Note: Content-Type header mat lagayein, FormData khud handle karega
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert(isEditing ? 'Banner update ho gaya!' : 'Banner upload ho gaya!');
                    fetchBanners();
                    setBannerToEdit(null);
                } else {
                    alert('Error: ' + data.message);
                }
            })
            .catch(err => alert('Upload karne mein issue aaya!'));
    };

    // D. Banner Delete karne ka logic
    const handleBannerDelete = (id) => {
        if (window.confirm('Kya aap is banner ko delete karna chahte hain?')) {
            fetch(`https://hamzaparas-apex-code.hf.space/api/banners/${id}`, { method: 'DELETE' })
                .then(res => res.json())
                .then(data => {
                    if (data.success) fetchBanners();
                });
        }
    };
    // 🔗 currentPage badalte hi URL + <title> + <meta description> + <meta robots> sync
    React.useEffect(() => {
        const path = pageToPath(currentPage);
        if (window.location.pathname !== path) {
            window.history.pushState({ page: currentPage }, '', path);
        }

        const meta = PAGE_META[currentPage] || PAGE_META['home'];
        document.title = meta.title;

        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', meta.desc);

        let metaRobots = document.querySelector('meta[name="robots"]');
        if (!metaRobots) {
            metaRobots = document.createElement('meta');
            metaRobots.setAttribute('name', 'robots');
            document.head.appendChild(metaRobots);
        }
        metaRobots.setAttribute('content', INDEXABLE_PAGES.includes(currentPage) ? 'index, follow' : 'noindex, nofollow');
    }, [currentPage]);

    // ⬅️➡️ Browser Back/Forward button pe bhi sahi page khule
    React.useEffect(() => {
        const handlePopState = () => setCurrentPage(pathToPage(window.location.pathname));
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);
    const [openFaqIndex, setOpenFaqIndex] = React.useState(null);
    const toContactUs = (e) => { e.preventDefault(); setCurrentPage('contact-us'); };
    const toComplain = (e) => { e.preventDefault(); setCurrentPage('complain-form'); };
    // NAYA STATE: Selected Plan ki details save karne ke liye
    const [selectedPlan, setSelectedPlan] = React.useState({ name: '', price: '' });
    // NAYA STATE: Track karega ke user KAUNSE plans page se order kar raha hai
    const [sourcePlansPage, setSourcePlansPage] = React.useState('plans');
    // Purane states ke neechay ye add karein:
    const [isAdminLoggedIn, setIsAdminLoggedIn] = React.useState(
        localStorage.getItem('isAdminLoggedIn') === 'true'
    );
    // 🔒 SECURITY GUARD: Baad mein bhi (back/forward button, ya kisi aur tareeqay se) admin page na khule
    React.useEffect(() => {
        if (ADMIN_ONLY_PAGES.includes(currentPage) && !isAdminLoggedIn) {
            setCurrentPage('admin-login');
        }
    }, [currentPage, isAdminLoggedIn]);
    const [adminPassword, setAdminPassword] = React.useState('1122'); // Default password
    // ✅ WEBSITES FOR SALE KE LIYE NAYE STATES
    const [websites, setWebsites] = React.useState([]);
    const [websiteToEdit, setWebsiteToEdit] = React.useState(null);
    const [selectedWebsiteDesc, setSelectedWebsiteDesc] = React.useState(null);
    const [selectedWebsiteForOrder, setSelectedWebsiteForOrder] = React.useState(null);
    // 🎯 CAROUSEL COMPONENT - QuickKitApp ke ANDAR define karein
    const CarouselComponent = ({ toServices, toPortfolio, toWebsitesForSale, setCurrentPage }) => {
        const [currentIndex, setCurrentIndex] = React.useState(0);
        const trackRef = React.useRef(null);
        const totalSlides = 4;
        const gap = 25;

        // 📱 GET VISIBLE SLIDES BASED ON SCREEN WIDTH
        const getVisibleSlides = () => {
            const width = window.innerWidth;
            if (width <= 600) return 1;
            if (width <= 1024) return 2;
            return 3;
        };

        // Function to slide
        const slideTo = (index) => {
            const track = trackRef.current;
            if (!track) return;
            const slides = track.querySelectorAll('.action-carousel-slide');
            if (!slides.length) return;
            const slideWidth = slides[0]?.offsetWidth || 0;
            const visible = getVisibleSlides();
            const maxIndex = Math.max(0, totalSlides - visible);
            const safeIndex = Math.max(0, Math.min(maxIndex, index));
            track.style.transform = `translateX(-${safeIndex * (slideWidth + gap)}px)`;
            track.dataset.index = safeIndex;
            setCurrentIndex(safeIndex);
        };

        // Next slide function
        const nextSlide = () => {
            const visible = getVisibleSlides();
            const maxIndex = Math.max(0, totalSlides - visible);
            setCurrentIndex(prev => {
                const next = prev < maxIndex ? prev + 1 : 0;
                setTimeout(() => slideTo(next), 50);
                return next;
            });
        };

        // Previous slide function
        const prevSlide = () => {
            const visible = getVisibleSlides();
            const maxIndex = Math.max(0, totalSlides - visible);
            setCurrentIndex(prev => {
                const next = prev > 0 ? prev - 1 : maxIndex;
                setTimeout(() => slideTo(next), 50);
                return next;
            });
        };

        // Auto-slide effect
        React.useEffect(() => {
            setTimeout(() => slideTo(0), 100);
            const interval = setInterval(nextSlide, 4000);
            return () => clearInterval(interval);
        }, []);

        // Handle window resize
        React.useEffect(() => {
            const handleResize = () => {
                const track = trackRef.current;
                if (!track) return;
                const slides = track.querySelectorAll('.action-carousel-slide');
                if (!slides.length) return;
                const slideWidth = slides[0]?.offsetWidth || 0;
                const visible = getVisibleSlides();
                const maxIndex = Math.max(0, totalSlides - visible);
                let current = parseInt(track.dataset.index || '0');
                if (current > maxIndex) {
                    current = maxIndex;
                    track.dataset.index = current;
                    setCurrentIndex(current);
                }
                track.style.transform = `translateX(-${current * (slideWidth + gap)}px)`;
            };

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }, []);

        return React.createElement('div', { className: 'action-carousel-wrapper' },

            // LEFT ARROW
            React.createElement('button', {
                className: 'carousel-arrow-btn left',
                onClick: (e) => {
                    e.stopPropagation();
                    prevSlide();
                }
            }, '‹'),

            // TRACK
            React.createElement('div', {
                ref: trackRef,
                className: 'action-carousel-track',
                'data-index': '0',
                style: { display: 'flex', gap: '25px' }
            },
                // Card 1: Services
                React.createElement('div', { className: 'action-carousel-slide' },
                    React.createElement('div', { className: 'action-detail-card', style: { border: '1px solid rgba(0, 242, 254, 0.1)' } },
                        React.createElement('div', null,
                            React.createElement('div', {
                                className: 'card-image-mockup',
                                style: { background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(0,0,0,0.4))' }
                            },
                                React.createElement('div', { style: { width: '85%', height: '60%', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(0, 242, 254, 0.2)' } },
                                    React.createElement('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
                                        React.createElement('div', { style: { width: '40%', height: '12px', background: '#00f2fe', borderRadius: '3px' } }),
                                        React.createElement('div', { style: { width: '30%', height: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' } }),
                                        React.createElement('div', { style: { width: '20%', height: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' } })
                                    ),
                                    React.createElement('div', { style: { width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '12px', borderRadius: '2px' } }),
                                    React.createElement('div', { style: { width: '70%', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '6px', borderRadius: '2px' } })
                                )
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' } },
                                React.createElement('span', { style: { color: '#00f2fe', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: '700' } }, 'PRIMARY CTA'),
                                React.createElement('div', { className: 'badge-glow-cyan', style: { width: '10px', height: '10px', borderRadius: '50%', background: '#00f2fe' } })
                            ),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.25rem', fontWeight: '700', margin: '0 0 10px 0' } }, 'Explore Services'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: '1.6', margin: '0' } }, 'Triggers the main services array. Routes users to premium development architectures.')
                        ),
                        React.createElement('div', {
                            onClick: toServices, className: 'inline-action-btn',
                            style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }
                        }, 'Execute Pathway toServices() →')
                    )
                ),

                // Card 2: Portfolio
                React.createElement('div', { className: 'action-carousel-slide' },
                    React.createElement('div', { className: 'action-detail-card', style: { border: '1px solid rgba(255, 0, 128, 0.1)' } },
                        React.createElement('div', null,
                            React.createElement('div', {
                                className: 'card-image-mockup',
                                style: { background: 'linear-gradient(135deg, rgba(255, 0, 128, 0.15), rgba(0,0,0,0.4))' }
                            },
                                React.createElement('div', { style: { display: 'flex', gap: '8px', width: '85%' } },
                                    React.createElement('div', { style: { flex: '1', height: '55px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255, 0, 128, 0.2)', padding: '6px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } },
                                        React.createElement('div', { style: { width: '100%', height: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' } }),
                                        React.createElement('div', { style: { width: '50%', height: '6px', background: '#ff0080', borderRadius: '2px' } })
                                    ),
                                    React.createElement('div', { style: { flex: '1', height: '55px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '6px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } },
                                        React.createElement('div', { style: { width: '100%', height: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' } }),
                                        React.createElement('div', { style: { width: '50%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' } })
                                    )
                                )
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' } },
                                React.createElement('span', { style: { color: '#ff0080', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: '700' } }, 'SECONDARY CTA'),
                                React.createElement('div', { className: 'badge-glow-pink', style: { width: '10px', height: '10px', borderRadius: '50%', background: '#ff0080' } })
                            ),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.25rem', fontWeight: '700', margin: '0 0 10px 0' } }, 'View Portfolio'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: '1.6', margin: '0' } }, 'Initializes the live builds matrix. Grants immediate analytical access to production case studies.')
                        ),
                        React.createElement('div', {
                            onClick: toPortfolio, className: 'inline-action-btn',
                            style: { color: '#ff0080', fontSize: '0.85rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }
                        }, 'Execute Pathway toPortfolio() →')
                    )
                ),

                // Card 3: Marketplace
                React.createElement('div', { className: 'action-carousel-slide' },
                    React.createElement('div', { className: 'action-detail-card', style: { border: '1px solid rgba(0, 224, 140, 0.1)' } },
                        React.createElement('div', null,
                            React.createElement('div', {
                                className: 'card-image-mockup',
                                style: { background: 'linear-gradient(135deg, rgba(0, 224, 140, 0.15), rgba(0,0,0,0.4))' }
                            },
                                React.createElement('div', { style: { width: '85%', height: '60%', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(0, 224, 140, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px', width: '60%' } },
                                        React.createElement('div', { style: { width: '100%', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' } }),
                                        React.createElement('div', { style: { width: '70%', height: '6px', background: '#00e28c', borderRadius: '2px' } })
                                    ),
                                    React.createElement('div', { style: { width: '30px', height: '20px', background: 'rgba(0, 224, 140, 0.2)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#00e28c', fontWeight: 'bold' } }, '$')
                                )
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' } },
                                React.createElement('span', { style: { color: '#00e28c', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: '700' } }, 'COMMERCE BRIDGE'),
                                React.createElement('div', { className: 'badge-glow-emerald', style: { width: '10px', height: '10px', borderRadius: '50%', background: '#00e28c' } })
                            ),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.25rem', fontWeight: '700', margin: '0 0 10px 0' } }, 'Marketplace Hub'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: '1.6', margin: '0' } }, 'Establishes direct link-state parameters with the active acquisition marketplace.')
                        ),
                        React.createElement('div', {
                            onClick: toWebsitesForSale, className: 'inline-action-btn',
                            style: { color: '#00e28c', fontSize: '0.85rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }
                        }, 'Execute Pathway toWebsitesForSale() →')
                    )
                ),

                // Card 4: Jobs
                React.createElement('div', { className: 'action-carousel-slide' },
                    React.createElement('div', { className: 'action-detail-card', style: { border: '1px solid rgba(255, 189, 46, 0.1)' } },
                        React.createElement('div', null,
                            React.createElement('div', {
                                className: 'card-image-mockup',
                                style: { background: 'linear-gradient(135deg, rgba(255, 189, 46, 0.15), rgba(0,0,0,0.4))' }
                            },
                                React.createElement('div', { style: { width: '85%', height: '65%', padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255, 189, 46, 0.2)', display: 'flex', flexDirection: 'column', gap: '8px' } },
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('div', { style: { width: '50%', height: '8px', background: '#ffbd2e', borderRadius: '2px' } }),
                                        React.createElement('div', { style: { width: '15%', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' } })
                                    ),
                                    React.createElement('div', { style: { width: '100%', height: '2px', background: 'rgba(255,255,255,0.08)' } }),
                                    React.createElement('div', { style: { width: '80%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' } }),
                                    React.createElement('div', { style: { width: '90%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' } })
                                )
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' } },
                                React.createElement('span', { style: { color: '#ffbd2e', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: '700' } }, 'TALENT CORRIDOR'),
                                React.createElement('div', { className: 'badge-glow-amber', style: { width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' } })
                            ),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.25rem', fontWeight: '700', margin: '0 0 10px 0' } }, 'Career Hub'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: '1.6', margin: '0' } }, 'Modifies the root UI state variables to mount the available job pipelines.')
                        ),
                        React.createElement('div', {
                            onClick: () => setCurrentPage('available-jobs'), className: 'inline-action-btn',
                            style: { color: '#ffbd2e', fontSize: '0.85rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }
                        }, 'Execute State modification →')
                    )
                )
            ),

            // RIGHT ARROW
            React.createElement('button', {
                className: 'carousel-arrow-btn right',
                onClick: (e) => {
                    e.stopPropagation();
                    nextSlide();
                }
            }, '›')
        );
    };

    // ✅ BACKEND SE SAARI WEBSITES FETCH KARNE WALA FUNCTION
    const fetchWebsites = () => {
        fetch('https://hamzaparas-apex-code.hf.space/api/websites') // Backend mein yeh API banani hogi
            .then(res => res.json())
            .then(data => { if (data.success) setWebsites(data.websites); })
            .catch(err => console.log('Websites fetch error:', err));
    };

    // ✅ APP LOAD HOTE HI WEBSITES BHI FETCH KARO
    // Purane useEffect ko is se replace kar dein:
    React.useEffect(() => {
        fetchJobs();
        fetchWebsites();
    }, []);

    // ✅ JOBS KE LIYE NAYE STATES
    const [jobs, setJobs] = React.useState([]);
    // ✅ EMPLOYEES KE LIYE STATES
    const [employees, setEmployees] = React.useState([]);
    const [employeeSearchQuery, setEmployeeSearchQuery] = React.useState('');
    const [employeeToEdit, setEmployeeToEdit] = React.useState(null); // ✅ Edit State

    const fetchEmployees = () => {
        fetch('https://hamzaparas-apex-code.hf.space/api/employees')
            .then(res => res.json())
            .then(data => { if (data.success) setEmployees(data.employees); })
            .catch(err => console.log('Employees fetch error:', err));
    };

    const toEmployeeList = (e) => {
        if (e) e.preventDefault();
        setEmployeeToEdit(null); // Page kholte hi form fresh ho
        fetchEmployees();
        setCurrentPage('employee-list');
    };

    // ✅ EMPLOYEE ADD & EDIT SUBMIT HANDLER
    const handleEmployeeSubmit = (e) => {
        e.preventDefault();
        const data = {
            name: e.target.name.value,
            father_name: e.target.father_name.value,
            position: e.target.position.value,
            email: e.target.email.value,
            contact: e.target.contact.value,
            address: e.target.address.value,
            date_of_join: e.target.date_of_join.value,
            serial_no: e.target.serial_no.value,          // 👈 Naya data collect kiya
            cnic: e.target.cnic.value,                    // 👈 Naya data collect kiya
            date_of_resign: e.target.date_of_resign.value, // 👈 Naya data collect kiya
            status: e.target.status.value,
            address: e.target.address.value             // 👈 Naya data collect kiya
        };

        const isEditing = employeeToEdit !== null;
        const url = isEditing
            ? `https://hamzaparas-apex-code.hf.space/api/employees/${employeeToEdit.id}`
            : 'https://hamzaparas-apex-code.hf.space/api/employees';
        const method = isEditing ? 'PUT' : 'POST';

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert(isEditing ? '✅ Employee Updated!' : '✅ Employee Added!');
                    setEmployeeToEdit(null); // Reset form
                    fetchEmployees();
                } else {
                    alert('🚫 Error: ' + data.message);
                }
            })
            .catch(err => alert('🚫 Network Error!'));
    };

    // ✅ EMPLOYEE DELETE HANDLER
    const handleEmployeeDelete = (empId) => {
        if (!window.confirm('Pakka delete karna hai is employee ko?')) return;

        fetch(`https://hamzaparas-apex-code.hf.space/api/employees/${empId}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) fetchEmployees();
                else alert('🚫 ' + data.message);
            })
            .catch(err => alert('🚫 Delete karne mein error aaya!'));
    };

    // ✅ EDIT BUTTON CLICK HANDLER
    const editEmployee = (emp) => {
        setEmployeeToEdit(emp);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Form pe wapas le jaye
    };
    const [jobToEdit, setJobToEdit] = React.useState(null); // null = Naya Job, value = Edit ho raha hai
    const [selectedJobDescription, setSelectedJobDescription] = React.useState(null); // Description Modal
    const [selectedJobForApply, setSelectedJobForApply] = React.useState(null); // Apply Form ke liye job

    // ✅ BACKEND SE SAARI JOBS FETCH KARNE WALA FUNCTION
    const fetchJobs = () => {
        fetch('https://hamzaparas-apex-code.hf.space/api/jobs')
            .then(res => res.json())
            .then(data => { if (data.success) setJobs(data.jobs); })
            .catch(err => console.log('Jobs fetch error:', err));
    };

    // ✅ APP LOAD HOTE HI JOBS FETCH KARO
    React.useEffect(() => {
        fetchJobs();
    }, []);

    // Admin Navigation Functions
    const toAdminPanel = (e) => { e.preventDefault(); setCurrentPage('admin-panel'); };
    const toUpdatePassword = (e) => { e.preventDefault(); setCurrentPage('update-password'); };
    // Purane navigation functions ke neechay yeh paste karein
    const toUploadPage = (e) => {
        if (e) e.preventDefault();
        setCurrentPage('upload-page');
    };

    // ✅ WEBSITES NAVIGATION FUNCTIONS
    const toWebsiteUploadForm = (e) => {
        if (e) e.preventDefault();
        setWebsiteToEdit(null); // Naya add karne ke liye form reset
        setCurrentPage('website-upload-form');
    };

    const toWebsitesForSale = (e) => {
        if (e) e.preventDefault();
        fetchWebsites();
        setCurrentPage('websites-for-sale');
    };

    const toWebsiteOrderForm = (website) => (e) => {
        if (e) e.preventDefault();
        setSelectedWebsiteForOrder(website);
        setCurrentPage('website-order-form');
    };

    const toEditWebsiteForm = (website) => (e) => {
        if (e) e.preventDefault();
        setWebsiteToEdit(website);
        setCurrentPage('website-upload-form');
    };

    // ✅ JOBS NAVIGATION FUNCTIONS
    const toJobUploadForm = (e) => {
        if (e) e.preventDefault();
        setJobToEdit(null); // Naya job add karne ke liye reset
        setCurrentPage('job-upload-form');
    };

    const toAvailableJobs = (e) => {
        if (e) e.preventDefault();
        fetchJobs();
        setCurrentPage('available-jobs');
    };

    const toJobApplyForm = (job) => (e) => {
        if (e) e.preventDefault();
        setSelectedJobForApply(job);
        setCurrentPage('job-apply-form');
    };

    const toEditJobForm = (job) => (e) => {
        if (e) e.preventDefault();
        setJobToEdit(job);
        setCurrentPage('job-upload-form');
    };
    // NAYA FUNCTION: Plan aur Price pass karne ke liye
    const toContactForm = (planName, planPrice) => (e) => {
        e.preventDefault();
        setSelectedPlan({ name: planName, price: planPrice });
        setSourcePlansPage(currentPage); // ✅ Yaad rakho konse plans page se order hua
        setCurrentPage('contact-form');
    };

    // FORM SUBMIT FUNCTION: Bina page load kiye message bhejne ke liye
    // FORM SUBMIT FUNCTION: Bina pop-up error ke direct Thank You page par le jane ke liye
    const handleFormSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerText = 'Sending... ⏳';
            submitBtn.disabled = true;
        }

        fetch('https://formspree.io/f/mqeoolep', {
            method: 'POST',
            body: new FormData(form),
            mode: 'no-cors'
        })
            .then(() => {
                form.reset();
                setCurrentPage('thank-you');
            })
            .catch(() => {
                form.reset();
                setCurrentPage('thank-you');
            });
    };
    const toHome = (e) => { e.preventDefault(); setCurrentPage('home'); };
    const toServices = (e) => { e.preventDefault(); setCurrentPage('services'); };
    // ADMIN LOGIN LOGIC
    // 1. PYTHON API SE LOGIN CONNECT
    // ADMIN LOGIN LOGIC (No Success Pop-up Version)
    const handleAdminLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        fetch('https://hamzaparas-apex-code.hf.space/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setIsAdminLoggedIn(true);
                    localStorage.setItem('isAdminLoggedIn', 'true'); // Taake refresh par login rahay
                    setCurrentPage('admin-panel'); // ⚡ DIRECT REDIRECT (Pop-up hata diya)
                } else {
                    alert('🚫 ' + data.message); // Sirf galti par pop-up aayega
                }
            })
            .catch(err => alert('🚫 Backend Server se connection nahi ho saka!'));
    };

    // 2. PYTHON API SE PASSWORD UPDATE CONNECT
    // PYTHON API SE PASSWORD UPDATE CONNECT (No Success Pop-up Version)
    const handlePasswordUpdate = (e) => {
        e.preventDefault();
        const newPassword = e.target.newPassword.value;

        fetch('https://hamzaparas-apex-code.hf.space/api/admin/update-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ newPassword })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setCurrentPage('admin-panel'); // ⚡ DIRECT WAPAS (Pop-up hata diya)
                } else {
                    alert('🚫 ' + data.message); // Sirf galti par pop-up aayega
                }
            })
            .catch(err => alert('🚫 Password update karne mein error aaya!'));
    };

    // 3. LOGOUT LOGIC WITH REFRESH CLEAR
    // LOGOUT LOGIC WITH REFRESH CLEAR (No Pop-up Version)
    const handleLogout = (e) => {
        if (e) e.preventDefault();
        setIsAdminLoggedIn(false);
        localStorage.removeItem('isAdminLoggedIn'); // Refresh memory clear
        setCurrentPage('home'); // ⚡ DIRECT HOME (Pop-up hata diya)
    };

    // ✅ JOB ADD YA EDIT SUBMIT (Same form dono kaam karta hai)
    const handleJobFormSubmit = (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const salary = e.target.salary.value;
        const description = e.target.description.value;

        const isEditing = jobToEdit !== null;
        const url = isEditing
            ? `https://hamzaparas-apex-code.hf.space/api/jobs/${jobToEdit.id}`
            : 'https://hamzaparas-apex-code.hf.space/api/jobs';
        const method = isEditing ? 'PUT' : 'POST';

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, salary, description })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    fetchJobs();
                    setJobToEdit(null);
                    setCurrentPage('admin-panel');
                } else {
                    alert('🚫 ' + data.message);
                }
            })
            .catch(err => alert('🚫 Job save karne mein error aaya!'));
    };

    // ✅ WEBSITE ADD YA EDIT SUBMIT
    const handleWebsiteFormSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const imageLink = e.target.imageLink.value;
        const siteLink = e.target.siteLink.value;
        const description = e.target.description.value;

        const isEditing = websiteToEdit !== null;
        const url = isEditing
            ? `https://hamzaparas-apex-code.hf.space/api/websites/${websiteToEdit.id}`
            : 'https://hamzaparas-apex-code.hf.space/api/websites';
        const method = isEditing ? 'PUT' : 'POST';

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price, imageLink, siteLink, description })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    fetchWebsites();
                    setWebsiteToEdit(null);
                    setCurrentPage('upload-page');
                } else {
                    alert('🚫 ' + data.message);
                }
            })
            .catch(err => alert('🚫 Website save karne mein error aaya!'));
    };

    // ✅ WEBSITE DELETE
    const handleWebsiteDelete = (websiteId) => {
        if (!window.confirm('Pakka delete karna hai is website ko?')) return;

        fetch(`https://hamzaparas-apex-code.hf.space/api/websites/${websiteId}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) fetchWebsites();
                else alert('🚫 ' + data.message);
            })
            .catch(err => alert('🚫 Delete karne mein error aaya!'));
    };

    // ✅ JOB DELETE
    const handleJobDelete = (jobId) => {
        if (!window.confirm('Pakka delete karna hai is job ko?')) return;

        fetch(`https://hamzaparas-apex-code.hf.space/api/jobs/${jobId}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) fetchJobs();
                else alert('🚫 ' + data.message);
            })
            .catch(err => alert('🚫 Job delete karne mein error aaya!'));
    };


    const toPlans = (e) => { e.preventDefault(); setCurrentPage('plans'); };
    const toWpPlans = (e) => { e.preventDefault(); setCurrentPage('wp-plans'); };
    const toSeoPlans = (e) => { e.preventDefault(); setCurrentPage('seo-plans'); };
    const toAdsPlans = (e) => { e.preventDefault(); setCurrentPage('ads-plans'); };
    const toPortfolio = (e) => { e.preventDefault(); setCurrentPage('portfolio'); };
    const toAdminLogin = (e) => { e.preventDefault(); setCurrentPage('admin-login'); };
    const toParasPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('paras-portfolio'); };
    const toUsmanPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('usman-portfolio'); };
    const toPortfolioPlans = (e) => { e.preventDefault(); setCurrentPage('portfolio-plans'); };
    const toSaifPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('saif-portfolio'); };
    const toAbdulNafayPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('abdulnafay-portfolio'); };
    const toAbrarPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('abrar-portfolio'); };
    const toHamzaPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('hamza-portfolio'); };
    const toAliPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('ali-portfolio'); };
    const toAlamDarPortfolio = (e) => { if (e) e.preventDefault(); setCurrentPage('alamdar-portfolio'); };

    // 1. Header Element (Left: Text, Right: Logo Image)
    const headerElement = React.createElement(
        'header',
        { className: 'ultra-vip-header' },

        // Top Subtle Light Beam (Glass reflection line)
        React.createElement('div', { className: 'header-top-shine' }),

        // 1. Brand Logo Text (Apex Code)
        React.createElement('h1', {
            className: 'vip-logo-text',
            onClick: toHome
        },
            'APEX ',
            React.createElement('span', { className: 'vip-gradient-text' }, 'CODE')
        ),

        // 2. Interactive Neon Avatar Ring
        React.createElement('div', { className: 'vip-avatar-wrapper', onClick: toAdminLogin },
            React.createElement('div', { className: 'vip-pulse-ring' }),
            React.createElement('div', { className: 'vip-avatar-core' },
                React.createElement('img', {
                    className: 'vip-logo-img',
                    src: 'header.jpeg',
                    alt: 'Apex Code Logo'
                })
            )
        )
    );
    // Banners Display Component (Header ke neechay dikhane ke liye)
    // 🌟 Updated & Compact Banner Header Section
    // 🏆 Hyper-Luxury Cyber-Glass Banner (Wider + Interactive FX)
    const BannerHeaderSection = ({ banners }) => {

        if (currentPage !== 'home' || !banners || banners.length === 0) return null;
        // Smooth hover effect styles
        const cardHoverStyles = `
        .ultra-banner-card {
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.5s ease !important;
        }
        .ultra-banner-card:hover {
            transform: translateY(-6px) scale(1.01);
            border-color: rgba(0, 242, 254, 0.6) !important;
            box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.95),
                        0 0 50px rgba(0, 242, 254, 0.4),
                        0 0 90px rgba(157, 78, 221, 0.3),
                        inset 0 1px 3px rgba(255, 255, 255, 0.6) !important;
        }
        .ultra-banner-card:hover .banner-img-element {
            transform: scale(1.05);
            filter: brightness(1.15) contrast(1.12) saturate(1.12) !important;
        }
    
        .ultra-banner-card:hover .cta-button {
            background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%) !important;
            color: #000 !important;
            box-shadow: 0 0 20px rgba(0, 242, 254, 0.8) !important;
        }

        @media (max-width: 768px) {
            .banner-header-wrapper {
                padding: 0 12px !important;
                margin: 18px auto 28px auto !important;
            }
            .ultra-banner-card {
                height: 180px !important;
                border-radius: 18px !important;
            }
            .banner-badge {
                top: 10px !important;
                right: 10px !important;
                padding: 5px 12px !important;
                font-size: 0.6rem !important;
                letter-spacing: 1px !important;
            }
            .banner-text-container {
                bottom: 14px !important;
                left: 14px !important;
                right: 14px !important;
            }
            .banner-text-group {
                max-width: 65% !important;
                gap: 3px !important;
            }
            .banner-subtitle {
                font-size: 0.6rem !important;
                letter-spacing: 1px !important;
            }
            .banner-title {
                font-size: 1rem !important;
            }
            .cta-button {
                padding: 6px 12px !important;
                font-size: 0.7rem !important;
                border-radius: 10px !important;
            }
        }

        @media (max-width: 420px) {
            .ultra-banner-card {
                height: 150px !important;
                border-radius: 14px !important;
            }
            .banner-title {
                font-size: 0.85rem !important;
            }
            .banner-text-group {
                max-width: 58% !important;
            }
            .cta-button {
                padding: 5px 10px !important;
                font-size: 0.62rem !important;
            }
        }
    `;

        return React.createElement('div', {
            className: 'banner-header-wrapper',
            style: {
                width: '100%',
                maxWidth: '1350px', // 🚀 Max width Increased
                margin: '30px auto 45px auto',
                padding: '0 20px',
                boxSizing: 'border-box'
            }
        }, [
            // Injecting hover animation CSS
            React.createElement('style', { key: 'hover-styles' }, cardHoverStyles),

            banners.map((banner, index) =>
                React.createElement('div', {
                    key: banner.id || index,
                    className: 'ultra-banner-card',
                    style: {
                        width: '100%',
                        height: '250px', // Slightly taller for wide layout
                        borderRadius: '28px',
                        position: 'relative',
                        overflow: 'hidden',
                        background: 'linear-gradient(135deg, #0a0c14 0%, #121624 100%)',

                        // 💎 HIGH-VOLTAGE MULTI-LAYER GLOW
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                        boxShadow: `
                        0 20px 45px -15px rgba(0, 0, 0, 0.9),
                        0 0 35px rgba(0, 242, 254, 0.22),
                        0 0 70px rgba(157, 78, 221, 0.18),
                        inset 0 1px 2px rgba(255, 255, 255, 0.4)
                    `,
                        marginBottom: '30px',
                        cursor: 'pointer'
                    }
                }, [
                    // 1. 🌈 AURORA TOP NEON LIGHTBAR
                    React.createElement('div', {
                        key: 'aurora-bar',
                        style: {
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            background: 'linear-gradient(90deg, #00f2fe, #9d4edd, #ff007f, #00f2fe)',
                            zIndex: 6,
                            boxShadow: '0 0 15px #00f2fe'
                        }
                    }),

                    // 2. 💎 GLASSMORPHISM FLOATING BADGE (TOP-RIGHT)
                    React.createElement('div', {
                        key: 'glass-badge',
                        className: 'banner-badge',
                        style: {
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            zIndex: 5,
                            padding: '8px 18px',
                            borderRadius: '30px',
                            background: 'rgba(255, 255, 255, 0.07)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.25)',
                            color: '#00f2fe',
                            fontSize: '0.75rem',
                            fontWeight: '800',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)'
                        }
                    }, banner.tag || 'NEW OFFER'),

                    // 3. 🖼️ ULTRA HIGH-DEF IMAGE WITH ZOOM ANIMATION
                    React.createElement('img', {
                        key: 'banner-img',
                        className: 'banner-img-element',
                        src: banner.image,
                        alt: banner.title || 'Banner',
                        style: {
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            display: 'block',
                            filter: 'brightness(1.06) contrast(1.1) saturate(1.05)',
                            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease'
                        }
                    }),

                    // 4. 🌌 VIGNETTE & CINEMATIC GRADIENT OVERLAY
                    React.createElement('div', {
                        key: 'cinematic-overlay',
                        style: {
                            position: 'absolute',
                            inset: 0,
                            background: 'radial-gradient(circle at top right, rgba(0,242,254,0.1) 0%, transparent 60%), linear-gradient(180deg, rgba(10, 12, 20, 0.15) 0%, rgba(10, 12, 20, 0.6) 55%, rgba(6, 7, 12, 0.95) 100%)',
                            pointerEvents: 'none',
                            zIndex: 2
                        }
                    }),

                    // 5. ✍️ PREMIUM TYPOGRAPHY + CALL TO ACTION
                    (banner.title || banner.subtitle) ? React.createElement('div', {
                        key: 'text-container',
                        className: 'banner-text-container',
                        style: {
                            position: 'absolute',
                            bottom: '24px',
                            left: '28px',
                            right: '28px',
                            zIndex: 4,
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'space-between'
                        }
                    }, [
                        // Text details
                        React.createElement('div', {
                            key: 'text-group',
                            className: 'banner-text-group',
                            style: { display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '75%' }
                        }, [
                            banner.subtitle ? React.createElement('span', {
                                key: 'subtitle',
                                className: 'banner-subtitle',
                                style: {
                                    color: '#00f2fe',
                                    fontSize: '0.8rem',
                                    fontWeight: '800',
                                    letterSpacing: '2px',
                                    textTransform: 'uppercase',
                                    textShadow: '0 0 12px rgba(0, 242, 254, 0.7)'
                                }
                            }, banner.subtitle) : null,

                            banner.title ? React.createElement('h3', {
                                key: 'title',
                                className: 'banner-title',
                                style: {
                                    margin: 0,
                                    color: '#ffffff',
                                    fontSize: '1.55rem',
                                    fontWeight: '800',
                                    letterSpacing: '0.4px',
                                    textShadow: '0 3px 15px rgba(0, 0, 0, 0.95), 0 0 25px rgba(255, 255, 255, 0.25)',
                                    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
                                }
                            }, banner.title) : null
                        ]),

                        // Floating Glass Button (Interactive CTA)
                        React.createElement('div', {
                            key: 'cta-btn',
                            className: 'cta-button',
                            style: {
                                padding: '10px 22px',
                                borderRadius: '14px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                backdropFilter: 'blur(12px)',
                                WebkitBackdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.25)',
                                color: '#fff',
                                fontSize: '0.85rem',
                                fontWeight: '700',
                                letterSpacing: '0.5px',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 8px 20px rgba(0,0,0,0.4)'
                            }
                        }, banner.btnText || 'Explore Now →')
                    ]) : null
                ])
            )
        ]);
    };

    // 2. Main Content Element
    let mainElement;

    if (currentPage === 'services') {

        // UPDATED STYLE: Card ke side par aane wali detail box ka layout aur premium look
        const detailBoxStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.6))',
            padding: '30px 35px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            textAlign: 'left', // Side layout ke liye left-align behtar lagta hai
            fontSize: '1.05rem',
            boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
            flex: '1', // Bachi hui saari jagah le lega
            display: 'flex',
            alignItems: 'center', // Content ko vertically center karne ke liye
            backdropFilter: 'blur(10px)'
        };

        // UPDATED STYLE: Card aur Detail Box ko side-by-side (Row) align karne ke liye
        const groupStyle = {
            display: 'flex',
            flexDirection: 'row', // Side-by-side alignment
            alignItems: 'stretch', // Dono (Card aur Box) ki height bilkul BARABER rakhega
            gap: '30px', // Card aur box ke beech ka fasla
            marginBottom: '50px',
            width: '100%',
            maxWidth: '1100px' // Wide screen par proper spread ke liye
        };

        mainElement = React.createElement('main', { className: 'services-page' },
            // 1️⃣ 👑 ULTRA-PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya takay layout wrap ho sake
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 20px',                       // Margin-bottom thoda kam kiya mobile space ke liye
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 20px',                        // Padding mobile ke liye adjust ki
                    width: 'fit-content',
                    maxWidth: '92%',                             // Screen ke dono side se safe gap rakhega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: 'clamp(1.25rem, 4.8vw, 2.3rem)', // Text lamba hai isliye mobile par thoda aur scale-down hoga
                        fontWeight: '800',
                        letterSpacing: '0.5px',                  // Overlap se bachane ke liye mobile friendly spacing
                        textAlign: 'center',
                        margin: '0',
                        display: 'inline-flex',                  // flex se inline-flex kiya tight mapping ke liye
                        alignItems: 'center',
                        gap: '8px',
                        whiteSpace: 'nowrap',                    // Kisi bhi haal mein text ko single line mein lock rakhega
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'The Services We Provide')
            ),
            React.createElement('p', {
                className: 'services-sub-text',
                style: {
                    fontSize: 'clamp(0.9rem, 3.5vw, 1.1rem)',    // Sub-text bhi mobile screen ke mutabiq scale ho jayegi
                    textAlign: 'center',
                    padding: '0 15px',                           // Taki sides se responsive text safe rahe
                    margin: '0 auto',
                    maxWidth: '600px',
                    lineHeight: '1.5'
                }
            }, 'We craft high-performance digital experiences tailored to your needs.'),
            // Container jo saaray rows ko hold karega
            React.createElement('div', {
                style: {
                    ...groupStyle,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '30px',
                    alignItems: 'stretch', // Ensures both Card and Detail Box match in height perfectly
                    width: '100%',
                    maxWidth: '900px',
                    marginTop: '30px',
                    marginBottom: '30px'
                },
                className: 'service-row-group'
            },
                // LEFT CARD: HYPER-PREMIUM CUSTOM CODE ENGINE
                React.createElement('div', {
                    className: 'service-card hyper-premium-card',
                    style: {
                        background: 'rgba(10, 11, 18, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(0, 242, 254, 0.02)',
                        backdropFilter: 'blur(30px)',
                        WebkitBackdropFilter: 'blur(30px)',
                        padding: '40px 30px',
                        borderRadius: '32px',
                        textAlign: 'left',
                        flex: '0 0 350px',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                    }
                },
                    // 1. TOP HARDWARE ACCENT BAR (Signature Neon Edge Glow)
                    React.createElement('div', {
                        style: {
                            position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                            background: 'linear-gradient(90deg, transparent, #00f2fe, #ff0080, transparent)',
                            filter: 'drop-shadow(0 2px 8px rgba(0, 242, 254, 0.8))'
                        }
                    }),

                    React.createElement('div', null,
                        // TOP BADGE & BRAND ICON LAYER INLINE
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' } },
                            // Frosted Code Icon Wrapper
                            React.createElement('div', {
                                style: {
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    width: '50px', height: '50px', borderRadius: '14px',
                                    background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(255,255,255,0.01))',
                                    border: '1px solid rgba(0, 242, 254, 0.3)',
                                    color: '#00f2fe', fontSize: '1.2rem', fontWeight: '900',
                                    letterSpacing: '-1px', textShadow: '0 0 12px rgba(0, 242, 254, 0.5)'
                                }
                            }, '</>'),

                            // Micro Popular Pill Badge (with glowing indicator dot)
                            React.createElement('div', {
                                style: {
                                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                                    background: 'rgba(255, 0, 128, 0.08)', border: '1px solid rgba(255, 0, 128, 0.2)',
                                    padding: '5px 12px', borderRadius: '12px'
                                }
                            },
                                React.createElement('span', { style: { width: '6px', height: '6px', backgroundColor: '#ff0080', borderRadius: '50%', boxShadow: '0 0 6px #ff0080' } }),
                                React.createElement('span', { style: { color: '#ff0080', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.8px', textTransform: 'uppercase' } }, 'Popular')
                            )
                        ),

                        // HEADING
                        React.createElement('h3', {
                            style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '12px', lineHeight: '1.3' }
                        }, 'Code Base Website Development'),

                        // SHORT DESCRIPTION
                        React.createElement('p', {
                            style: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '30px' }
                        }, 'Custom, highly optimized, secure, and lightning-fast websites built from scratch using clean code architecture.')
                    ),

                    // ULTRA-PREMIUM HIGH-CONTRAST WHITE ACTION BUTTON
                    React.createElement('button', {
                        className: 'card-btn enterprise-action',
                        onClick: toPlans,
                        style: {
                            width: '100%', padding: '14px',
                            background: '#fff', color: '#0a0b12',
                            border: '1px solid #fff', borderRadius: '14px',
                            fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer',
                            boxShadow: '0 12px 25px rgba(255, 255, 255, 0.08)',
                            transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                        }
                    },
                        'Get Started',
                        React.createElement('span', { style: { fontSize: '1rem', transform: 'translateY(-1px)' } }, '→')
                    )
                ),

                // RIGHT DETAIL BOX: OMNI-DIRECTIONAL TEXT PANEL
                React.createElement('div', {
                    style: {
                        ...detailBoxStyle,
                        flex: '1 1 450px', // Fluid scale for responsive layouts
                        background: 'rgba(15, 17, 26, 0.5)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '32px',
                        padding: '40px 35px',
                        color: 'rgba(255, 255, 255, 0.75)',
                        fontSize: '1rem',
                        lineHeight: '1.75',
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        textAlign: 'left',
                        position: 'relative'
                    }
                },
                    // Subtle vertical neon alignment bar on the inner left edge
                    React.createElement('div', {
                        style: {
                            position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                            background: 'linear-gradient(to bottom, #00f2fe, transparent)'
                        }
                    }),

                    'At Apex Code, we specialize in engineering robust, scalable, and fully customized web architectures from the ground up. Whether you need a complex dynamic web application, a secure enterprise platform, or a lightning-fast frontend with a powerful backend database, our tailored code solutions ensure unparalleled performance. We utilize the latest modern tech stacks to guarantee that your application is future-proof, highly responsive, and uniquely designed to handle your specific business logic without the bloat of traditional templates.'
                ),

                // --- GROUP 2: WORDPRESS BASE ---
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Dono layers ki height perfectly barabar rahegi
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'service-row-group'
                },
                    // LEFT CARD: PREMIUM WORDPRESS ENGINE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(33, 117, 155, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'left',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (WordPress Corporate Blue Glow Strip)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #21759b, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(33, 117, 155, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // TOP BADGE & BRAND ICON LAYER INLINE
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' } },
                                // Micro WordPress Icon Circle
                                React.createElement('div', {
                                    style: {
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        width: '50px', height: '50px', borderRadius: '14px',
                                        background: 'linear-gradient(135deg, rgba(33, 117, 155, 0.15), rgba(255,255,255,0.01))',
                                        border: '1px solid rgba(33, 117, 155, 0.3)',
                                        color: '#21759b', fontSize: '1.6rem', fontWeight: '900',
                                        textShadow: '0 0 12px rgba(33, 117, 155, 0.5)'
                                    }
                                }, 'W'),

                                // Tech Pill Badge
                                React.createElement('div', {
                                    className: 'card-badge',
                                    style: {
                                        background: 'rgba(255, 255, 255, 0.05)', color: 'rgba(255, 255, 255, 0.7)',
                                        padding: '4px 12px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: '800',
                                        letterSpacing: '1px', border: '1px solid rgba(255, 255, 255, 0.08)'
                                    }
                                }, 'CMS Architecture')
                            ),

                            // HEADING
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '12px', lineHeight: '1.3' }
                            }, 'WordPress Base Web Development'),

                            // SHORT DESCRIPTION
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '30px' }
                            }, 'Professional, fully responsive, and easy-to-manage enterprise pipelines integrated with clean layouts.')
                        ),

                        // ULTRA-PREMIUM CONTRAST WHITE BUTTON
                        React.createElement('button', {
                            className: 'card-btn enterprise-action',
                            onClick: toWpPlans,
                            style: {
                                width: '100%', padding: '14px',
                                background: '#fff', color: '#0a0b12',
                                border: '1px solid #fff', borderRadius: '14px',
                                fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer',
                                boxShadow: '0 12px 25px rgba(255, 255, 255, 0.08)',
                                transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }
                        },
                            'Get Started',
                            React.createElement('span', { style: { fontSize: '1rem', transform: 'translateY(-1px)' } }, '→')
                        )
                    ),

                    // RIGHT DETAIL BOX: HIGH-END CORPORATE TEXT PANEL
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px', // Responsive scaling
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Subtle Left-side micro accent indicator (adds premium structural polish)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #21759b, transparent)'
                            }
                        }),

                        'Our professional WordPress solutions are perfect for businesses looking for a powerful, flexible, and easily manageable Content Management System (CMS). We do more than just install standard themes; we craft custom, pixel-perfect designs, integrate advanced plugins like WooCommerce for e-commerce, and implement strict security protocols. We empower your team to easily update content on the fly while we handle the technical heavy lifting, ensuring your site remains fast, secure, and user-friendly.'
                    )
                ),

                // --- GROUP 3: SEO OPTIMIZATION ---
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Card aur Detail Box ki height har resolution par unique aur identical rahegi
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'service-row-group'
                },
                    // LEFT CARD: HYPER-PREMIUM SEO GROWTH ENGINE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(0, 242, 254, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'left',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Algorithmic Growth Emerald to Cyan Glow Strip)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #10b981, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(16, 185, 129, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // TOP BADGE & BRAND ICON LAYER INLINE
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' } },
                                // Micro SEO Text Branding Frame
                                React.createElement('div', {
                                    style: {
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        width: '55px', height: '50px', borderRadius: '14px',
                                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(255,255,255,0.01))',
                                        border: '1px solid rgba(0, 242, 254, 0.3)',
                                        color: '#00f2fe', fontSize: '1rem', fontWeight: '900',
                                        letterSpacing: '0.5px', textShadow: '0 0 12px rgba(0, 242, 254, 0.5)'
                                    }
                                }, 'SEO'),

                                // Micro Growth Pill Badge with active green neon dot
                                React.createElement('div', {
                                    style: {
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
                                        padding: '5px 12px', borderRadius: '12px'
                                    }
                                },
                                    React.createElement('span', { style: { width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%', boxShadow: '0 0 6px #10b981' } }),
                                    React.createElement('span', { style: { color: '#10b981', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.8px', textTransform: 'uppercase' } }, 'Growth')
                                )
                            ),

                            // HEADING
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '12px', lineHeight: '1.3' }
                            }, 'Website SEO Optimization'),

                            // SHORT DESCRIPTION
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '30px' }
                            }, 'Boost your website ranking on Google with advanced on-page SEO, technical audits, speed optimization, and keyword strategy.')
                        ),

                        // ULTRA-PREMIUM HIGH-CONTRAST SOLID WHITE ACTION BUTTON
                        React.createElement('button', {
                            className: 'card-btn enterprise-action',
                            onClick: toSeoPlans,
                            style: {
                                width: '100%', padding: '14px',
                                background: '#fff', color: '#0a0b12',
                                border: '1px solid #fff', borderRadius: '14px',
                                fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer',
                                boxShadow: '0 12px 25px rgba(255, 255, 255, 0.08)',
                                transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }
                        },
                            'Get Started',
                            React.createElement('span', { style: { fontSize: '1rem', transform: 'translateY(-1px)' } }, '→')
                        )
                    ),

                    // RIGHT DETAIL BOX: INSULATED GLASS COMPARTMENT
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px', // Asymmetric grid scaling
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Subtle vertical vector border on the left inner edge
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #10b981, transparent)'
                            }
                        }),

                        'A stunning website is only effective if your target audience can actually find it. Our comprehensive SEO strategies are strictly data-driven and results-oriented. We conduct deep technical SEO audits, extensive keyword research, strategic on-page optimization, and authoritative backlink building. Our primary goal is to rank your digital assets on the first page of Google, driving high-quality organic traffic, enhancing your brand\'s digital footprint, and significantly increasing your conversion rates.'
                    )
                ),

                // --- GROUP 3: PORTFOLIO & CUSTOM DESIGN SERVICES ---
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch',
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'service-row-group'
                },
                    // LEFT CARD: PORTFOLIO SERVICES
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(157, 78, 221, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'left',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // Neon Bar
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #9d4edd, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(157, 78, 221, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // TOP BADGE & ICON
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' } },
                                React.createElement('div', {
                                    style: {
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        width: '50px', height: '50px', borderRadius: '14px',
                                        background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.15), rgba(255,255,255,0.01))',
                                        border: '1px solid rgba(157, 78, 221, 0.3)',
                                        color: '#9d4edd', fontSize: '1.4rem', fontWeight: '900'
                                    }
                                }, '🎨'),

                                React.createElement('div', {
                                    style: {
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        background: 'rgba(157, 78, 221, 0.08)', border: '1px solid rgba(157, 78, 221, 0.2)',
                                        padding: '5px 12px', borderRadius: '12px'
                                    }
                                },
                                    React.createElement('span', { style: { color: '#9d4edd', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.8px', textTransform: 'uppercase' } }, 'Showcase')
                                )
                            ),

                            // HEADING
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '12px', lineHeight: '1.3' }
                            }, 'Portfolio & Design Showcase'),

                            // SHORT DESCRIPTION
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '30px' }
                            }, 'High-impact personal & agency portfolios crafted to convert visitors into high-paying clients.')
                        ),

                        // BUTTON
                        React.createElement('button', {
                            className: 'card-btn enterprise-action',
                            onClick: toPortfolioPlans,
                            style: {
                                width: '100%', padding: '14px',
                                background: '#fff', color: '#0a0b12',
                                border: '1px solid #fff', borderRadius: '14px',
                                fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer',
                                boxShadow: '0 12px 25px rgba(255, 255, 255, 0.08)',
                                transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }
                        },
                            'Get Started',
                            React.createElement('span', { style: { fontSize: '1rem', transform: 'translateY(-1px)' } }, '→')
                        )
                    ),

                    // RIGHT DETAIL BOX
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #9d4edd, transparent)'
                            }
                        }),
                        'We design and develop stunning interactive portfolio websites tailored for developers, freelancers, agencies, and businesses. Our focus is on UI/UX excellence, fast page transitions, and responsive components that showcase your real-world work with extreme precision and style.'
                    )
                ),
                // --- GROUP 4: MONETIZATION & ADS ---
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Ensures unified responsive heights between both blocks
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'service-row-group'
                },
                    // LEFT CARD: HYPER-PREMIUM MONETIZATION ENGINE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card monetization-stream',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(250, 204, 21, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'left',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Liquid Gold to Cyber Cyan Monetization Strip)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #faccc88, #4facfe, transparent)', // Gold to Cyan gradient
                                background: 'linear-gradient(90deg, transparent, #eab308, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(234, 179, 8, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // TOP BADGE & BRAND ICON LAYER INLINE
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' } },
                                // Micro Currency/Revenue Custom Icon Box
                                React.createElement('div', {
                                    style: {
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        width: '50px', height: '50px', borderRadius: '14px',
                                        background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.15), rgba(255,255,255,0.01))',
                                        border: '1px solid rgba(234, 179, 8, 0.3)',
                                        color: '#eab308', fontSize: '1.2rem', fontWeight: '900',
                                        letterSpacing: '1px', textShadow: '0 0 12px rgba(234, 179, 8, 0.5)'
                                    }
                                }, '$$$'),

                                // Micro Earn Pill Badge with an active gold neon blinking dot
                                React.createElement('div', {
                                    style: {
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        background: 'rgba(234, 179, 8, 0.08)', border: '1px solid rgba(234, 179, 8, 0.2)',
                                        padding: '5px 12px', borderRadius: '12px'
                                    }
                                },
                                    React.createElement('span', { style: { width: '6px', height: '6px', backgroundColor: '#eab308', borderRadius: '50%', boxShadow: '0 0 6px #eab308' } }),
                                    React.createElement('span', { style: { color: '#eab308', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.8px', textTransform: 'uppercase' } }, 'Earn')
                                )
                            ),

                            // HEADING
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '12px', lineHeight: '1.3' }
                            }, 'Placing Ads on Website'),

                            // SHORT DESCRIPTION
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '30px' }
                            }, 'Monetize your web traffic setup with AdSense, Adsterra, or Monetag. High-revenue ad placements without ruining user experience.')
                        ),

                        // ULTRA-PREMIUM HIGH-CONTRAST SOLID WHITE ACTION BUTTON
                        React.createElement('button', {
                            className: 'card-btn enterprise-action',
                            onClick: toAdsPlans,
                            style: {
                                width: '100%', padding: '14px',
                                background: '#fff', color: '#0a0b12',
                                border: '1px solid #fff', borderRadius: '14px',
                                fontSize: '0.95rem', fontWeight: '800', cursor: 'pointer',
                                boxShadow: '0 12px 25px rgba(255, 255, 255, 0.08)',
                                transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }
                        },
                            'Get Started',
                            React.createElement('span', { style: { fontSize: '1rem', transform: 'translateY(-1px)' } }, '→')
                        )
                    ),

                    // RIGHT DETAIL BOX: MONETIZATION GLASS CONTAINER
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px', // Fluid scale matrix
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Subtle gold-tinted vertical architectural border on the left inner edge
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #eab308, transparent)'
                            }
                        }),

                        'Transform your daily website traffic into a consistent and highly lucrative revenue stream. We expertly manage the integration and optimization of top-tier ad networks such as Google AdSense, Adsterra, Advertica, and Monetag. Our strategic ad placements are meticulously designed to maximize your Click-Through Rates (CTR) and overall revenue, all while maintaining a clean, uninterrupted user experience that keeps your visitors engaged and your page loading speeds lightning fast.'
                    )

                ),
                // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                // 🖥️ FIXED RESPONSIVE WIDE LAYOUT (100% ERROR FREE)
                // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

                React.createElement('div', {
                    style: {
                        width: '100%',
                        margin: '60px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '40px',
                        boxSizing: 'border-box'
                    },
                    className: 'premium-showcase-container'
                },

                    // 🌐 Dynamic responsive CSS
                    React.createElement('style', null, `
        @media (max-width: 968px) {
            .res-card {
                flex-direction: column !important;
                align-items: flex-start !important; /* Card content starts from left */
                padding: 24px !important;
                gap: 24px !important;
            }
            .res-img-wrap {
                flex: none !important;
                width: 100% !important;
                display: flex !important;
                justify-content: center !important; /* 🎯 Image centered */
            }
            .res-img {
                height: 220px !important;
                width: 100% !important;
                max-width: 100% !important;
                object-fit: cover !important;
            }
            .res-content {
                flex: none !important;
                width: 100% !important;
                text-align: left !important; /* ✍️ Text aligned to start/left */
            }
        }
    `),

                    // 🏷️ CARD 1: Robust Architecture
                    React.createElement('div', {
                        className: 'res-card',
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '5%',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transition: 'all 0.3s ease'
                        }
                    },
                        React.createElement('div', { className: 'res-img-wrap', style: { flex: '1.2', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=600&auto=format&fit=crop',
                                alt: 'Software Engineering',
                                className: 'res-img',
                                style: { width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.95)' }
                            })
                        ),
                        React.createElement('div', { className: 'res-content', style: { flex: '1.5', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#00f2fe', fontSize: '1.6rem', fontWeight: '700', marginBottom: '18px', letterSpacing: '0.5px' } }, '01 / Robust Architecture & Deep Engineering'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '1.02rem', marginBottom: '25px' } }, 'Beyond raw aesthetics, true digital transformation rests upon the framework of modern software infrastructure. Our dedicated code architectures are planned with utmost algorithmic precision, deploying decoupled microservices, secure containerization, and advanced asynchronous database pipelines.'),
                            React.createElement('button', {
                                style: { padding: '10px 24px', background: 'transparent', color: '#fff', border: '1px solid #00f2fe', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(0, 242, 254, 0.2)' }
                            }, 'Explore Architecture')
                        )
                    ),

                    // 🏷️ CARD 2: Next-Gen UI/UX
                    React.createElement('div', {
                        className: 'res-card',
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '5%',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transition: 'all 0.3s ease'
                        }
                    },
                        React.createElement('div', { className: 'res-img-wrap', style: { flex: '1.2', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600&auto=format&fit=crop',
                                alt: 'UI/UX Interactive Design',
                                className: 'res-img',
                                style: { width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.95)' }
                            })
                        ),
                        React.createElement('div', { className: 'res-content', style: { flex: '1.5', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#ff0080', fontSize: '1.6rem', fontWeight: '700', marginBottom: '18px', letterSpacing: '0.5px' } }, '02 / Next-Gen UI/UX & High-Fidelity Frameworks'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '1.02rem', marginBottom: '25px' } }, 'An interface must seamlessly translate brand values into immersive emotional touchpoints. We deploy professional-grade design research, user path telemetry, and intuitive behavioral mapping to compose visually breathtaking, high-fidelity interfaces.'),
                            React.createElement('button', {
                                style: { padding: '10px 24px', background: 'transparent', color: '#fff', border: '1px solid #ff0080', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(255, 0, 128, 0.2)' }
                            }, 'View Interface Solutions')
                        )
                    ),


                    // 🏷️ CARD 3: SEO Dominance
                    React.createElement('div', {
                        className: 'res-card',
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '5%',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transition: 'all 0.3s ease'
                        }
                    },
                        React.createElement('div', { className: 'res-img-wrap', style: { flex: '1.2', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
                                alt: 'SEO Analytics',
                                className: 'res-img',
                                style: { width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.95)' }
                            })
                        ),
                        React.createElement('div', { className: 'res-content', style: { flex: '1.5', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#10b981', fontSize: '1.6rem', fontWeight: '700', marginBottom: '18px', letterSpacing: '0.5px' } }, '03 / Data-Driven SEO Optimization Engines'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '1.02rem', marginBottom: '25px' } }, 'Digital relevance demands absolute structural synchronicity with Search Engine algorithms. Our core optimizations run deep, engineering structural schema-markups, comprehensive semantical search structures, and highly advanced crawling protocols.'),
                            React.createElement('button', {
                                style: { padding: '10px 24px', background: 'transparent', color: '#fff', border: '1px solid #10b981', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(16, 185, 129, 0.2)' }
                            }, 'Optimize Domain')
                        )
                    ),

                    // 🏷️ CARD 4: Programmatic Ads
                    React.createElement('div', {
                        className: 'res-card',
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '5%',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transition: 'all 0.3s ease'
                        }
                    },
                        React.createElement('div', { className: 'res-img-wrap', style: { flex: '1.2', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop',
                                alt: 'Ad Integration Strategy',
                                className: 'res-img',
                                style: { width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.95)' }
                            })
                        ),
                        React.createElement('div', { className: 'res-content', style: { flex: '1.5', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#eab308', fontSize: '1.6rem', fontWeight: '700', marginBottom: '18px', letterSpacing: '0.5px' } }, '04 / Programmatic Ad Integration & Monetization'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '1.02rem', marginBottom: '25px' } }, 'Transform your massive visitor pools into continuous streams of predictable digital capital. We specialize in automated, programmatic ad infrastructure deployments, engineering advanced layout matrices for premium networks.'),
                            React.createElement('button', {
                                style: { padding: '10px 24px', background: 'transparent', color: '#fff', border: '1px solid #eab308', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(234, 179, 8, 0.2)' }
                            }, 'Maximize Yield')
                        )
                    ),

                    // 🏷️ CARD 5: Continuous DevOps
                    React.createElement('div', {
                        className: 'res-card',
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '5%',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transition: 'all 0.3s ease'
                        }
                    },
                        React.createElement('div', { className: 'res-img-wrap', style: { flex: '1.2', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop',
                                alt: 'DevOps & Security',
                                className: 'res-img',
                                style: { width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.95)' }
                            })
                        ),
                        React.createElement('div', { className: 'res-content', style: { flex: '1.5', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#a855f7', fontSize: '1.6rem', fontWeight: '700', marginBottom: '18px', letterSpacing: '0.5px' } }, '05 / Continuous DevOps Operations & Auditing'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '1.02rem', marginBottom: '25px' } }, 'Launching your platform is merely the initial phase of long-term commercial digital success. We provide comprehensive DevOps deployment pipelines, complete with automatic threat monitoring and cloud safety systems.'),
                            React.createElement('button', {
                                style: { padding: '10px 24px', background: 'transparent', color: '#fff', border: '1px solid #a855f7', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(168, 85, 247, 0.2)' }
                            }, 'Deploy DevOps')
                        )
                    )
                )
            )

        );
    } else if (currentPage === 'plans') {
        // ✨ NEW DESIGN: Modern Grid Pricing Table (Inspired by image_db1ba2.png)
        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                onClick: toServices, // Yeh aapko direct Services wale main page/state per le jayega
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateY(-2px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                },
                style: {
                    display: 'block',
                    margin: '0 auto 30px auto',
                    padding: '10px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                }
            }, '← Back to Services'),

            // Headings
            // 👑 PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya takay screen size ke mutabiq adapt ho sake
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 15px',                       // Margin-bottom thoda adjust kiya mobile spacing ke liye
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',                        // Padding mobile ke liye thodi kam ki
                    width: 'fit-content',
                    maxWidth: '92%',                             // Card ko mobile screen ke andar wrap rakhega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        display: 'inline-block',
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                        margin: '0',
                        fontSize: 'clamp(1.3rem, 5vw, 2.5rem)',  // Mobile par automatically responsive scale down hoga
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',                    // Text ko force karega ke ek hi line me clean dikhay
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Website Development Plans')
            ),
            React.createElement('p', {
                style: {
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: '30px',                        // Mobile par gap 50px se kam kar ke 30px kiya takay scroll lamba na ho
                    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',   // Sub-text ka size bhi mobile par automatic adjust hoga
                    padding: '0 15px',                           // Sides se safe padding di hai
                    maxWidth: '500px',
                    margin: '0 auto 30px'
                }
            }, 'Choose the best plan that fits your business needs.'),

            // Grid Container
            React.createElement('div', {
                style: { display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', alignItems: 'stretch' }
            },

                // 📦 1st Card: Basic Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Basic Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '50K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Fast, clean custom static HTML/CSS/JS architecture engineered from scratch.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Fully responsive layouts customized for absolute fluid rendering on mobile & desktop.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Zero template bloat ensuring high speed and neat performance optimization.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Baseline setup & flawless deployment structure on modern cloud hosting pipelines.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Basic Plan', '50K PKR')
                    }, 'Select Basic Plan')
                ),

                // 📦 2nd Card: Standard Plan (Highlighted Premium Center)
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(0, 242, 254, 0.03)', border: '1px solid #00f2fe', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(0, 242, 254, 0.05)', position: 'relative' }
                },
                    // Popular Badge
                    React.createElement('div', { style: { position: 'absolute', top: '-15px', right: '25px', background: '#00f2fe', color: '#000', fontSize: '0.8rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' } }, 'Best Value'),
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: '#00f2fe', margin: '0 0 10px 0', fontWeight: '700' } }, 'Standard Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '100K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(0, 242, 254, 0.2)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Completely dynamic multi-page custom platform designed for scaling businesses.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Seamless declarative frontend UI framework architectures for ultimate smoothness.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Lightweight live database cluster configurations (MongoDB Atlas integration).'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Secure backend API routing handlers coupled with basic custom tracking structures.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', background: '#00f2fe', color: '#000', border: 'none' },
                        onClick: toContactForm('Standard Plan', '100K PKR')
                    }, 'Select Standard Plan')
                ),

                // 📦 3rd Card: Premium Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Premium Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '200K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Elite, enterprise full-stack suites modeled around highly scalable platforms.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Complex cloud system setups (Render/Vercel pipelines) with extreme runtime configurations.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Multi-layered data route firewalls combined with custom database structures.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Advanced core script optimization and intricate programmatic search indexing tracking.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Premium Plan', '200K PKR')
                    }, 'Select Premium Plan')
                ), // <-- Ye aapke existing Website Development Grid Container ka closing bracket hai
                // ✨ UPGRADED DESIGN: Modern Grid Pricing Table for Website Development Plans
                mainElement = React.createElement('main', {
                    style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
                },


                    // ✨ UPGRADED SECTION: Deep Dive Detailed Breakdown (Added below cards for Web Dev)
                    React.createElement('div', {
                        style: { marginTop: '60px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }
                    },
                        React.createElement('h3', {
                            style: { fontSize: '1.8rem', fontWeight: '700', marginBottom: '30px', textAlign: 'center', color: '#00f2fe' }
                        }, 'Comprehensive Plan Breakdown & Strategy'),

                        React.createElement('div', {
                            style: { display: 'flex', flexDirection: 'column', gap: '30px' }
                        },
                            // Detail Box 1: Basic Web Dev Plan
                            React.createElement('div', {
                                style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                            },
                                React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '01 / Basic Architecture — Core Strategic Breakdown'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                                    'The Basic Plan is engineered specifically for startups, portfolios, and informational sites looking to launch a fast frontend presentation layer. We avoid bloated drag-and-drop templates, coding the semantic layout using vanilla HTML/CSS/JS configurations. By writing clean layouts from the ground up, we minimize script weight and runtime layout shifts, ensuring crisp initial loading alignment across all mobile and modern desktop nodes. Your site deploys immediately onto global cloud hosting nodes with production-ready asset caching pipelines to maintain absolute baseline stability.'
                                )
                            ),

                            // Detail Box 2: Standard Full-Stack Plan
                            React.createElement('div', {
                                style: { background: 'rgba(0, 242, 254, 0.02)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(0, 242, 254, 0.15)' }
                            },
                                React.createElement('h4', { style: { fontSize: '1.2rem', color: '#00f2fe', marginBottom: '10px', fontWeight: '600' } }, '02 / Standard Plan — Dynamic Full-Stack Integration'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                                    'Designed for scaling digital platforms and modern businesses, the Standard Plan targets interactive UI components using declarative framework logic. We wire this frontend interface directly to structured database architectures (such as MongoDB Atlas dynamic clusters) and clean backend routing nodes. This enables persistent user state synchronization, form captures, and dynamic data delivery on demand. All routes undergo structured API security checks, maintaining ultra-smooth rendering speeds and dynamic flexibility without hitting performance boundaries.'
                                )
                            ),

                            // Detail Box 3: Premium Scaling System
                            React.createElement('div', {
                                style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                            },
                                React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '03 / Premium Plan — High Scale Enterprise Engine'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                                    'The Premium Plan produces a serverless ecosystem optimized for massive computational pipelines and intense user loads. We manage your full-stack deployment setups through continuous integration routines mapped directly onto edge platforms like Vercel or Render. Security structures implement multi-layered route filters and strong schema isolated fields to completely block scripting attacks. This comprehensive stack is monitored by custom log monitors and advanced analytics handlers, forcing immediate bot indexing and providing the infrastructure needed for large-scale application scaling.'
                                )
                            )
                        )
                    )
                ),

                // ✨ ENTERPRISE LAYER: Deep Dive Breakdown Sections for Web Development Plans
                React.createElement('div', {
                    style: { marginTop: '80px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '60px' }
                },
                    React.createElement('h2', {
                        style: { fontSize: '2.2rem', fontWeight: '800', marginBottom: '50px', textAlign: 'center', background: 'linear-gradient(135deg, #fff, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                    }, 'Deep Dive Technical Architecture'),

                    React.createElement('div', {
                        style: { display: 'flex', flexDirection: 'column', gap: '80px' }
                    },

                        // 🎯 SECTION 1: BASIC WEB DEVELOPMENT PLAN EXTENDED
                        React.createElement('div', {
                            style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                        },
                            React.createElement('div', { style: { flex: '1 1 450px' } },
                                React.createElement('div', { style: { color: '#00f2fe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 01 / Frontend Core'),
                                React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Basic Plan: Vanilla Architecture & Mobile Responsiveness'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                    'Our Basic Plan bypasses generic template engines to deliver a website built entirely from scratch using clean vanilla HTML, CSS, and lightweight JS. This eliminates hidden framework overhead and page bloat, ensuring that initial paint times stay blazing fast.'
                                ),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                    'We integrate strict CSS flexbox and grid scaling parameters to ensure fluid layout reflows across high-density desktop screens down to modern mobile viewports. Deployment is integrated with automated hosting pipelines for rock-solid stability.'
                                )
                            ),
                            React.createElement('div', {
                                style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                            },
                                React.createElement('img', {
                                    src: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=80',
                                    alt: 'Frontend UI Coding Showcase',
                                    style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                                }),
                                React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 1.1: Custom UI node profiling for absolute frontend fluid rendering.')
                            )
                        ),

                        // ⚡ SECTION 2: STANDARD WEB DEVELOPMENT PLAN EXTENDED
                        React.createElement('div', {
                            style: { display: 'flex', flexWrap: 'wrap-reverse', gap: '40px', alignItems: 'center', background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.02), transparent)', padding: '30px', borderRadius: '24px', borderLeft: '3px solid #00f2fe' }
                        },
                            React.createElement('div', {
                                style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                            },
                                React.createElement('img', {
                                    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
                                    alt: 'Database and API Cluster Management',
                                    style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                                }),
                                React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 2.1: Live cluster routing and synchronous database schema mapping.')
                            ),
                            React.createElement('div', { style: { flex: '1 1 450px' } },
                                React.createElement('div', { style: { color: '#00f2fe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 02 / Full-Stack Integration'),
                                React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Standard Plan: Declarative UI Frameworks & Live Databases'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                    'The Standard Plan handles business scale expansion by implementing declarative modular components. This system handles complex UI rendering changes on the fly with seamless runtime transitions.'
                                ),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                    'We provision lightweight database storage systems (like MongoDB Atlas) to securely capture user interactions and state changes. Custom API endpoints process your internal server operations cleanly, laying out a solid path for scalable product growth.'
                                )
                            )
                        ),

                        // 💎 SECTION 3: PREMIUM WEB DEVELOPMENT PLAN EXTENDED
                        React.createElement('div', {
                            style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                        },
                            React.createElement('div', { style: { flex: '1 1 450px' } },
                                React.createElement('div', { style: { color: '#ff0080', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 03 / Cloud Scalability'),
                                React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Premium Plan: Enterprise Cloud Architecture & Optimization'),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                    'Designed for high-traffic enterprise demands, the Premium Plan delivers a serverless production environment. Your code is optimized for global edge deployments on frameworks like Vercel or Render pipelines, bringing server lag down to near-zero.'
                                ),
                                React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                    'Security parameters include custom route isolation firewalls and advanced schema protection models. Every core system module gets audited for strict compliance scripts, ensuring seamless integration with data tracking pipelines and search engine discovery bots.'
                                )
                            ),
                            React.createElement('div', {
                                style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                            },
                                React.createElement('img', {
                                    src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
                                    alt: 'Enterprise Server Metrics',
                                    style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                                }),
                                React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 3.1: Serverless application monitoring and cloud runtime optimization dashboards.')
                            )
                        )

                    )
                ), // <-- Iske baad aapka main return element complete ho jayega

            )
        );
    } else if (currentPage === 'portfolio-plans') {
        // ✨ Modern Grid Pricing Table for Portfolio & Showcase Plans
        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
        },
            React.createElement('button', {
                className: 'card-btn',
                onClick: toServices,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateY(-2px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                },
                style: {
                    display: 'block',
                    margin: '0 auto 30px auto',
                    padding: '10px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                }
            }, '← Back to Services'),

            React.createElement('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 15px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',
                    width: 'fit-content',
                    maxWidth: '92%',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        color: '#9d4edd',
                        margin: '0',
                        fontSize: 'clamp(1.3rem, 5vw, 2.5rem)',
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap'
                    }
                }, 'Portfolio & Showcase Plans')
            ),
            React.createElement('p', {
                style: {
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',
                    padding: '0 15px',
                    maxWidth: '500px',
                    margin: '0 auto 30px'
                }
            }, 'Choose the perfect portfolio package to showcase your work.'),

            React.createElement('div', {
                style: { display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', alignItems: 'stretch' }
            },

                // 📦 1st Card: Basic Portfolio Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Basic Portfolio Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '15K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Single-page interactive portfolio with smooth scroll sections.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Clean project showcase gallery with hover reveal effects.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Basic contact section with social media integration.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Mobile-responsive layout deployed on fast cloud hosting.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Basic Portfolio Plan', '15K PKR')
                    }, 'Select Basic Plan')
                ),

                // 📦 2nd Card: Standard Portfolio Plan (Highlighted Center)
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(157, 78, 221, 0.04)', border: '1px solid #9d4edd', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(157, 78, 221, 0.08)', position: 'relative' }
                },
                    React.createElement('div', { style: { position: 'absolute', top: '-15px', right: '25px', background: '#9d4edd', color: '#fff', fontSize: '0.8rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' } }, 'Best Value'),
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: '#9d4edd', margin: '0 0 10px 0', fontWeight: '700' } }, 'Standard Portfolio Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '25K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(157, 78, 221, 0.2)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Multi-page portfolio with custom page transitions and animations.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Case-study style project pages with detailed breakdowns.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Integrated contact form with automated lead notifications.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#9d4edd', fontWeight: 'bold' } }, '✓'), 'Basic SEO setup for improved discoverability.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', background: '#9d4edd', color: '#fff', border: 'none' },
                        onClick: toContactForm('Standard Portfolio Plan', '25K PKR')
                    }, 'Select Standard Plan')
                ),

                // 📦 3rd Card: Premium Portfolio Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Premium Portfolio Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '40K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Fully custom agency-grade portfolio with CMS-driven project uploads.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Advanced micro-interactions, parallax scrolling, and video showcases.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Advanced technical SEO and structured data for search ranking.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Dedicated analytics dashboard and priority support.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Premium Portfolio Plan', '40K PKR')
                    }, 'Select Premium Plan')
                )

            ),

            // 🌟 PREMIUM FEATURED SHOWCASE SECTION (5 IMAGE + SIDE TEXT CARDS)
            React.createElement('div', { style: { marginTop: '80px' } },
                React.createElement('h3', {
                    style: {
                        fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
                        fontWeight: '800',
                        textAlign: 'center',
                        marginBottom: '40px',
                        background: 'linear-gradient(90deg, #fff, rgba(255,255,255,0.5))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }
                }, 'Featured Portfolio Showcase Layouts'),

                React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '40px' } },

                    // Showcase 1
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '30px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '20px',
                            padding: '24px',
                            backdropFilter: 'blur(10px)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', borderRadius: '14px', overflow: 'hidden', height: '260px' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                                alt: 'Interactive Dashboard Portfolio',
                                style: { width: '100%', height: '100%', objectFit: 'cover' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px' } },
                            React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' } }, 'Layout 01'),
                            React.createElement('h4', { style: { fontSize: '1.6rem', margin: '8px 0 12px', color: '#fff' } }, 'Interactive Dashboard Showcase'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' } }, 'Ideal for software engineers, product managers, and data analysts looking to display live metric widgets, project analytics, and interactive GitHub integration.')
                        )
                    ),

                    // Showcase 2
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '30px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '20px',
                            padding: '24px',
                            backdropFilter: 'blur(10px)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', borderRadius: '14px', overflow: 'hidden', height: '260px' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
                                alt: 'Creative Agency & Artist Portfolio',
                                style: { width: '100%', height: '100%', objectFit: 'cover' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px' } },
                            React.createElement('span', { style: { color: '#9d4edd', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' } }, 'Layout 02'),
                            React.createElement('h4', { style: { fontSize: '1.6rem', margin: '8px 0 12px', color: '#fff' } }, 'Creative Visual Gallery'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' } }, 'Crafted specifically for UI/UX designers, photographers, and 3D visualizers featuring full-screen lightbox previews, smooth masonry layout, and fluid transitions.')
                        )
                    ),

                    // Showcase 3
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '30px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '20px',
                            padding: '24px',
                            backdropFilter: 'blur(10px)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', borderRadius: '14px', overflow: 'hidden', height: '260px' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
                                alt: 'Case Study & Long-Form Presentation',
                                style: { width: '100%', height: '100%', objectFit: 'cover' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px' } },
                            React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' } }, 'Layout 03'),
                            React.createElement('h4', { style: { fontSize: '1.6rem', margin: '8px 0 12px', color: '#fff' } }, 'In-Depth Case Study Layout'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' } }, 'Designed for consultants, strategists, and agencies. Focuses on detailed problem-solution breakdowns, workflow steps, and measurable client results.')
                        )
                    ),

                    // Showcase 4
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '30px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '20px',
                            padding: '24px',
                            backdropFilter: 'blur(10px)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', borderRadius: '14px', overflow: 'hidden', height: '260px' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80',
                                alt: 'Minimalist Monochromatic Portfolio',
                                style: { width: '100%', height: '100%', objectFit: 'cover' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px' } },
                            React.createElement('span', { style: { color: '#9d4edd', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' } }, 'Layout 04'),
                            React.createElement('h4', { style: { fontSize: '1.6rem', margin: '8px 0 12px', color: '#fff' } }, 'Minimalist Personal Brand'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' } }, 'Clean, high-typography presentation suited for founders, executive leaders, and keynote speakers wanting to establish an influential personal web presence.')
                        )
                    ),

                    // Showcase 5
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '30px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '20px',
                            padding: '24px',
                            backdropFilter: 'blur(10px)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', borderRadius: '14px', overflow: 'hidden', height: '260px' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80',
                                alt: 'Video & Motion Design Portfolio',
                                style: { width: '100%', height: '100%', objectFit: 'cover' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px' } },
                            React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' } }, 'Layout 05'),
                            React.createElement('h4', { style: { fontSize: '1.6rem', margin: '8px 0 12px', color: '#fff' } }, 'Dynamic Video & Motion Showcase'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' } }, 'Built for video editors, animators, and filmmakers with background video loops, showreel integration, and high-performance video modal players.')
                        )
                    )

                )
            ),

            // 💎 3 PURE TEXT-ONLY PREMIUM FEATURE BOXES (NO IMAGES)
            React.createElement('div', { style: { marginTop: '80px' } },
                React.createElement('h3', {
                    style: {
                        fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
                        fontWeight: '800',
                        textAlign: 'center',
                        marginBottom: '40px',
                        background: 'linear-gradient(90deg, #9d4edd, #00f2fe)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }
                }, 'Why Choose Our Custom Builds'),

                React.createElement('div', {
                    style: {
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '24px',
                        justifyContent: 'center',
                        alignItems: 'stretch'
                    }
                },
                    // Text Box 1
                    React.createElement('div', {
                        style: {
                            flex: '1 1 300px',
                            maxWidth: '370px',
                            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01))',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '20px',
                            padding: '30px 25px',
                            backdropFilter: 'blur(12px)',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                            display: 'flex',
                            flexDirection: 'column',
                            justify: 'space-between'
                        }
                    },
                        React.createElement('div', null,
                            React.createElement('span', {
                                style: {
                                    fontSize: '0.8rem',
                                    fontWeight: '700',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    color: '#00f2fe',
                                    background: 'rgba(0, 242, 254, 0.1)',
                                    padding: '4px 10px',
                                    borderRadius: '12px'
                                }
                            }, 'High Performance'),
                            React.createElement('h4', {
                                style: { fontSize: '1.4rem', color: '#fff', margin: '15px 0 10px', fontWeight: '700' }
                            }, 'Ultra-Fast Speed Optimization'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.95rem', lineHeight: '1.6', margin: '0' }
                            }, 'Every portfolio page is engineered with zero bloat code. Guaranteed sub-second load speeds, Google Lighthouse 95+ scores, and lightning-fast asset delivery for global reach.')
                        )
                    ),

                    // Text Box 2
                    React.createElement('div', {
                        style: {
                            flex: '1 1 300px',
                            maxWidth: '370px',
                            background: 'linear-gradient(145deg, rgba(157, 78, 221, 0.08), rgba(255, 255, 255, 0.01))',
                            border: '1px solid rgba(157, 78, 221, 0.3)',
                            borderRadius: '20px',
                            padding: '30px 25px',
                            backdropFilter: 'blur(12px)',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                            display: 'flex',
                            flexDirection: 'column',
                            justify: 'space-between'
                        }
                    },
                        React.createElement('div', null,
                            React.createElement('span', {
                                style: {
                                    fontSize: '0.8rem',
                                    fontWeight: '700',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    color: '#9d4edd',
                                    background: 'rgba(157, 78, 221, 0.15)',
                                    padding: '4px 10px',
                                    borderRadius: '12px'
                                }
                            }, 'Custom Engineering'),
                            React.createElement('h4', {
                                style: { fontSize: '1.4rem', color: '#fff', margin: '15px 0 10px', fontWeight: '700' }
                            }, 'Bespoke UI & Brand Identity'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.95rem', lineHeight: '1.6', margin: '0' }
                            }, 'No generic template shortcuts. We handcraft unique layouts, smooth scroll physics, interactive canvas effects, and sleek dark-mode aesthetics tailored to your personal brand.')
                        )
                    ),

                    // Text Box 3
                    React.createElement('div', {
                        style: {
                            flex: '1 1 300px',
                            maxWidth: '370px',
                            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01))',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '20px',
                            padding: '30px 25px',
                            backdropFilter: 'blur(12px)',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                            display: 'flex',
                            flexDirection: 'column',
                            justify: 'space-between'
                        }
                    },
                        React.createElement('div', null,
                            React.createElement('span', {
                                style: {
                                    fontSize: '0.8rem',
                                    fontWeight: '700',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    color: '#00f2fe',
                                    background: 'rgba(0, 242, 254, 0.1)',
                                    padding: '4px 10px',
                                    borderRadius: '12px'
                                }
                            }, 'Conversion Focused'),
                            React.createElement('h4', {
                                style: { fontSize: '1.4rem', color: '#fff', margin: '15px 0 10px', fontWeight: '700' }
                            }, 'Lead Capture & Analytics'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.95rem', lineHeight: '1.6', margin: '0' }
                            }, 'Turn profile visitors into high-paying clients. Built-in interactive booking systems, instant WhatsApp / Email triggers, and real-time visitor traffic tracking.')
                        )
                    )
                )
            )
        );
    } else if (currentPage === 'wp-plans') {
        // ✨ UPGRADED DESIGN: Modern Grid Pricing Table for WordPress Development Plans
        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                onClick: toServices,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateY(-2px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                },
                style: {
                    display: 'block',
                    margin: '0 auto 30px auto',
                    padding: '10px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                }
            }, '← Back to Services'),

            // Headings
            React.createElement('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 15px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',
                    width: 'fit-content',
                    maxWidth: '92%',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        color: '#ff0080',
                        margin: '0',
                        fontSize: 'clamp(1.3rem, 5vw, 2.5rem)',
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap'
                    }
                }, 'WordPress Development Plans')
            ),
            React.createElement('p', {
                style: {
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',
                    padding: '0 15px',
                    maxWidth: '500px',
                    margin: '0 auto 30px'
                }
            }, 'Powerful, flexible, and easily manageable CMS solutions for your business.'),

            // Grid Container
            React.createElement('div', {
                style: { display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', alignItems: 'stretch' }
            },

                // 📦 1st Card: Basic WordPress Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Basic WordPress Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '35K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Bespoke corporate layout mapping with clean, professional theme structuring.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Essential core theme configuration tuned for fast, reliable page loading.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Primary security plugin tuning to block common WordPress vulnerabilities.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Mobile-responsive layout rendering across all screen sizes.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Basic WordPress Plan', '35K PKR')
                    }, 'Select Basic Plan')
                ),

                // 📦 2nd Card: Standard WordPress Plan (Highlighted Center)
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 0, 128, 0.03)', border: '1px solid #ff0080', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(255, 0, 128, 0.05)', position: 'relative' }
                },
                    React.createElement('div', { style: { position: 'absolute', top: '-15px', right: '25px', background: '#ff0080', color: '#fff', fontSize: '0.8rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' } }, 'Best Value'),
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: '#ff0080', margin: '0 0 10px 0', fontWeight: '700' } }, 'Standard WordPress Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '75K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,0,128,0.2)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Complete commercial business portal with multi-page dynamic structuring.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Advanced structural speed-cache controls for optimized load performance.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Multi-tier CRM contact routing integrated with lead capture forms.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Custom plugin integrations tailored to your business workflow.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', background: '#ff0080', color: '#fff', border: 'none' },
                        onClick: toContactForm('Standard WordPress Plan', '75K PKR')
                    }, 'Select Standard Plan')
                ),

                // 📦 3rd Card: Premium WordPress Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Premium WordPress Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '150K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Enterprise WooCommerce integration for full-scale e-commerce operations.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Headless content delivery tuning for maximum flexibility and speed.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Bespoke block modifier optimization with custom Gutenberg components.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Priority dedicated support with ongoing maintenance and updates.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Premium WordPress Plan', '150K PKR')
                    }, 'Select Premium Plan')
                )

            ), // <-- Grid Container Ends Here

            // ✨ UPGRADED SECTION: Comprehensive Plan Breakdown & Strategy
            React.createElement('div', {
                style: { marginTop: '60px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }
            },
                React.createElement('h3', {
                    style: { fontSize: '1.8rem', fontWeight: '700', marginBottom: '30px', textAlign: 'center', color: '#ff0080' }
                }, 'Comprehensive Plan Breakdown & Strategy'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '30px' }
                },
                    // Detail Box 1: Basic WordPress Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '01 / Basic WordPress Plan — Core CMS Setup & Theme Foundations'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'The Basic Plan delivers a clean, professionally structured WordPress installation built on a well-optimized theme foundation. We configure the essential plugin stack for security, caching, and SEO readiness right out of the gate, so your business gets an easily manageable CMS without unnecessary bloat. Layouts are hand-tuned to remain fluid across desktop and mobile viewports, giving you a fast, presentable launch point for portfolios, small business sites, and informational pages.'
                        )
                    ),

                    // Detail Box 2: Standard WordPress Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 0, 128, 0.02)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 0, 128, 0.15)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#ff0080', marginBottom: '10px', fontWeight: '600' } }, '02 / Standard WordPress Plan — Business Portal & CRM Integration'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'Designed for growing businesses, the Standard Plan expands your WordPress build into a complete commercial portal. We integrate structured contact and lead-capture routing, tune server-side and browser caching layers for speed, and wire in custom plugins that match your specific workflow. This tier is built for sites that need to do more than just look good — they need to convert visitors into inquiries reliably.'
                        )
                    ),

                    // Detail Box 3: Premium WordPress Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '03 / Premium WordPress Plan — WooCommerce & Headless Scaling'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'Built for high-volume shops and content-heavy platforms, the Premium Plan delivers a full WooCommerce-powered storefront with enterprise-grade checkout and inventory handling. We fine-tune headless content delivery for maximum flexibility, build bespoke Gutenberg block modifiers for editorial control, and back the entire system with priority maintenance so your store stays fast, secure, and always online.'
                        )
                    )
                )
            ),

            // 🛠️ TECHNICAL ARCHITECTURE BREAKDOWN (Deep Dive Technical Layer)
            React.createElement('div', {
                style: { marginTop: '80px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '60px' }
            },
                React.createElement('h2', {
                    style: { fontSize: '2.2rem', fontWeight: '800', marginBottom: '50px', textAlign: 'center', background: 'linear-gradient(135deg, #fff, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'Deep Dive Technical Architecture'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '80px' }
                },

                    // Phase 01 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#ff0080', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 01 / Theme & Security Mapping'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Basic Plan: Bespoke Theme Configuration & Hardened Core'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Basic Plan builds on a carefully selected theme foundation, customized rather than left as a generic out-of-the-box install. We restructure layout templates to match your brand identity while stripping out unused scripts that slow down first-paint rendering.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'Security plugins are configured with firewall rules, login-attempt limiting, and malware scanning enabled from day one, giving your site a hardened baseline before it ever goes live.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80',
                                alt: 'WordPress Theme and Security Configuration',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 1.1: Custom theme layout mapping and core plugin security hardening.')
                        )
                    ),

                    // Phase 02 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap-reverse', gap: '40px', alignItems: 'center', background: 'linear-gradient(90deg, rgba(255, 0, 128, 0.02), transparent)', padding: '30px', borderRadius: '24px', borderLeft: '3px solid #ff0080' }
                    },
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
                                alt: 'Business Portal CRM and Caching Architecture',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 2.1: Multi-tier CRM routing and structural speed-cache layering.')
                        ),
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#ff0080', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 02 / Business Portal Expansion'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Standard Plan: CRM Routing & Structural Speed-Cache Layers'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Standard Plan wires structured contact and lead-routing systems directly into your CMS backend, so every inquiry lands where it needs to without manual sorting.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'We layer object and page caching on top of the core install, cutting server response times significantly, while custom plugin integrations extend the platform to match your exact business workflow.'
                            )
                        )
                    ),

                    // Phase 03 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#00f2fe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 03 / Commerce & Headless Scale'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Premium Plan: WooCommerce Engine & Headless Delivery Tuning'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Premium Plan configures a full WooCommerce environment capable of handling high product volumes, complex variations, and secure payment gateway integrations without slowdowns.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'For teams that need front-end flexibility, we tune the WordPress REST/GraphQL layer for headless content delivery, and build bespoke Gutenberg block modifiers giving editors precise, code-free control over page composition.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=80',
                                alt: 'WooCommerce Storefront and Headless CMS Delivery',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 3.1: WooCommerce checkout pipeline and headless content delivery tuning.')
                        )
                    )

                )
            )
        );
    } else if (currentPage === 'seo-plans') {
        // ✨ UPGRADED DESIGN: Modern Grid Pricing Table for SEO Optimization Plans
        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                onClick: toServices, // Yeh aapko direct Services wale main page/state per le jayega
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateY(-2px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                },
                style: {
                    display: 'block',
                    margin: '0 auto 30px auto',
                    padding: '10px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                }
            }, '← Back to Services'),

            // Headings
            // 👑 PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya takay layout wrap aur shrink ho sake
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 15px',                       // Mobile spacing ke mutabiq bottom margin adjust kiya
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',                        // Side padding mobile screen ke liye thodi optimal ki
                    width: 'fit-content',
                    maxWidth: '92%',                             // Container ko mobile screen ke edges ke andar secure rakhega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        display: 'inline-block',
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                        margin: '0',
                        fontSize: 'clamp(1.3rem, 5vw, 2.5rem)',  // Viewport width ke mutabiq font auto-scale down hoga
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',                    // Heading text break nahi hoga, hamesha ek line me rahega
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'SEO Optimization Plans')
            ),
            React.createElement('p', {
                style: {
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',   // Sub-text ka font size bhi modern fluid scale par chalega
                    padding: '0 15px',                           // Taki small viewports par text side walls se touch na kare
                    maxWidth: '500px',
                    margin: '0 auto 30px'                        // Space adjust ki takay mobile par faltu blank scrolling na ho
                }
            }, 'Choose the best SEO package to grow your online presence.'),

            // Grid Container
            React.createElement('div', {
                style: { display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', alignItems: 'stretch' }
            },

                // 📦 1st Card: Basic SEO Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Basic SEO Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '15K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Comprehensive On-Page SEO optimization for primary landing routes.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Targeted niche keyword research to index core business search phrases.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Precise Meta Title & Meta Description tag structuring for ranking smoothness.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Google Search Console setup and verification mapping.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Basic SEO Plan', '15K PKR')
                    }, 'Select Basic Plan')
                ),

                // 📦 2nd Card: Standard SEO Plan (Highlighted Center)
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(0, 242, 254, 0.03)', border: '1px solid #00f2fe', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(0, 242, 254, 0.05)', position: 'relative' }
                },
                    React.createElement('div', { style: { position: 'absolute', top: '-15px', right: '25px', background: '#00f2fe', color: '#000', fontSize: '0.8rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' } }, 'Best Value'),
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: '#00f2fe', margin: '0 0 10px 0', fontWeight: '700' } }, 'Standard SEO Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '30K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(0, 242, 254, 0.2)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Full On-Page optimization + high-intent Off-Page growth networks.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Strategic high-authority backlink profiling and outreach building.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Competitor ranking audits coupled with advanced keyword expansion plans.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#00f2fe', fontWeight: 'bold' } }, '✓'), 'Transparent monthly processing reports tracking performance & search positions.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', background: '#00f2fe', color: '#000', border: 'none' },
                        onClick: toContactForm('Standard SEO Plan', '30K PKR')
                    }, 'Select Standard Plan')
                ),

                // 📦 3rd Card: Premium SEO Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Premium SEO Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '50K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Advanced Core Web Vitals audit and script-level runtime speed optimization.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Intricate Technical SEO configuration (Sitemap, Schema markup, Robots architecture).'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Deep-dive programmatic competitor gap analysis and keyword conquesting.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Elite dedicated technical support + precision automated rank indexing setup.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Premium SEO Plan', '50K PKR')
                    }, 'Select Premium Plan')
                )

            ), // <-- Grid Container Ends Here

            // ✨ UPGRADED SECTION: Comprehensive Plan Breakdown & Strategy
            React.createElement('div', {
                style: { marginTop: '60px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }
            },
                React.createElement('h3', {
                    style: { fontSize: '1.8rem', fontWeight: '700', marginBottom: '30px', textAlign: 'center', color: '#00f2fe' }
                }, 'Comprehensive Plan Breakdown & Strategy'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '30px' }
                },
                    // Detail Box 1: Basic SEO Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '01 / Basic SEO Plan — On-Page Essentials & Keyword Clustering'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'The Basic Plan sets up proper organic tracking lines by building out custom target page updates. We look deep into competitive keywords to separate high-converting traffic targets from dead clusters. By manually optimizing title metrics, headers, and semantic tag maps, your core web content satisfies top search console algorithms right out of the box, building an active foundation for sustainable domain trust.'
                        )
                    ),

                    // Detail Box 2: Standard SEO Plan
                    React.createElement('div', {
                        style: { background: 'rgba(0, 242, 254, 0.02)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(0, 242, 254, 0.15)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#00f2fe', marginBottom: '10px', fontWeight: '600' } }, '02 / Standard SEO Plan — Authority Optimization & Outreach Building'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'Tailored for expanding commercial niches, the Standard SEO framework handles complete hybrid rank acceleration models. We target competitor gap paths to discover valuable backlink signals and deploy premium contextual mentions across verified domains. This updates your organic index profile quickly while complete dashboard monitoring logs your exact ranking upgrades and click conversions transparently every month.'
                        )
                    ),

                    // Detail Box 3: Premium SEO Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '03 / Premium SEO Plan — Technical Architecture & Code Optimization'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'Built for complex dynamic storefronts and big corporate structures, the Premium system targets runtime code architectures. We align page elements to max out Google’s strict Core Web Vitals criteria by eliminating slow rendering block assets. From structured JSON-LD snippet maps to updated crawling robots logic, this structural upgrade accelerates automated tracking indexes while making your domain dominant across dense target spaces.'
                        )
                    )
                )
            ),

            // 🛠️ TECHNICAL ARCHITECTURE BREAKDOWN (Deep Dive Technical Layer)
            React.createElement('div', {
                style: { marginTop: '80px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '60px' }
            },
                React.createElement('h2', {
                    style: { fontSize: '2.2rem', fontWeight: '800', marginBottom: '50px', textAlign: 'center', background: 'linear-gradient(135deg, #fff, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'Deep Dive Technical Architecture'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '80px' }
                },

                    // Phase 01 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#00f2fe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 01 / On-Page Foundations'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Basic Plan: Semantic Mapping & Indexing Integrity'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Basic Plan initiates search engine crawling paths through semantic metadata restructuring. Rather than relying on simple automated metadata generators, we conduct meticulous, high-intent keyword clustering maps aligned with your niche business queries.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'By auditing your main layout templates, we implement hardcoded configurations for absolute heading tags (H1-H6) and optimize title tags to maximize CTR on SERPs. Complete integration with Google Search Console maps out validation schemas, resolving crawling errors before they can drop your indexing rates.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=600&q=80',
                                alt: 'SEO Key Performance Metrics Analysis',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 1.1: Web traffic crawling metrics and semantic keyword placement maps.')
                        )
                    ),

                    // Phase 02 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap-reverse', gap: '40px', alignItems: 'center', background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.02), transparent)', padding: '30px', borderRadius: '24px', borderLeft: '3px solid #00f2fe' }
                    },
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80',
                                alt: 'Off-Page Growth Networks and Backlink Analysis',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 2.1: Authority indexing comparison pipelines and domain score auditing.')
                        ),
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#00f2fe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 02 / Domain Growth & Authority Building'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Standard Plan: Hybrid On/Off-Page Optimization Ecosystem'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Standard Plan structures an expansive domain equity engine. We transition beyond on-site scripts into rigorous competitor rank conquesting, reverse-engineering high-ranking keyword targets and closing structural backlink opportunities.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'By leveraging our high-authority contextual outreach networks, we build high-quality links that accelerate your organic trust matrix. To maintain complete transparency, detailed positions are generated through advanced analytics pipelines that record monthly rank improvements.'
                            )
                        )
                    ),

                    // Phase 03 Section
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#ff0080', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 03 / Enterprise Technical Scale'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Premium Plan: Core Technical SEO & Runtime Optimization'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'Engineered specifically for enterprise portals, dynamic e-commerce pipelines, and highly competitive niches, the Premium Plan delivers precise technical optimizations. We audit code architectures to fine-tune script-level performance, matching Google’s strict Core Web Vitals parameters.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'This configuration structures complete JSON-LD schema layouts, optimizing breadcrumbs and product markup arrays for rich snippet visibility. Backed by fully updated XML sitemaps and microdata tuning, this elite plan forces immediate bots indexing while sustaining long-term organic authority.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
                                alt: 'Technical SEO Audit Performance Data',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 3.1: Core Web Vitals profiling dashboard and runtime code optimization.')
                        )
                    )

                )
            )
        );
    } else if (currentPage === 'ads-plans') {
        // ✨ UPGRADED DESIGN: Modern Grid Pricing Table for Ads Placement Plans
        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', color: '#fff', fontFamily: "'Inter', sans-serif" }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                onClick: toServices, // Yeh aapko direct Services wale main page/state per le jayega
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateY(-2px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                },
                style: {
                    display: 'block',
                    margin: '0 auto 30px auto',
                    padding: '10px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                }
            }, '← Back to Services'),

            // Headings
            // 👑 PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya takay container responsive auto-fit ho ske
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 15px',                       // Margin-bottom mobile viewport ke hissab se optimize kiya
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',                        // Sides padding thodi responsive ki
                    width: 'fit-content',
                    maxWidth: '92%',                             // Container mobile boundaries ke andar hi lock rahega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        display: 'inline-block',
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                        margin: '0',
                        fontSize: 'clamp(1.3rem, 5vw, 2.5rem)',  // Fluid pricing heading size, mobile par perfect scale down hoga
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',                    // Heading text line split hokar tootega nahi
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Ads Placement Plans')
            ),
            React.createElement('p', {
                style: {
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',   // Paragraph text size dynamic screen tracking ke mutabiq
                    padding: '0 15px',                           // Text edge bleeding rokne ke liye left/right padding
                    maxWidth: '500px',
                    margin: '0 auto 30px'                        // Space down scaling takay responsive flow seamless lagay
                }
            }, 'Monetize your website traffic with the right ads package.'),

            // Grid Container
            React.createElement('div', {
                style: { display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', alignItems: 'stretch' }
            },

                // 📦 1st Card: Basic Ads Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Basic Ads Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '10K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Standard Google AdSense integration with clean template layout injection.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Baseline ad placement setups avoiding UI layout shift issues.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Essential setup for native banner scripts and core text ad nodes.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Safe site policy validation checks to minimize ad serving restrictions.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Basic Ads Plan', '10K PKR')
                    }, 'Select Basic Plan')
                ),

                // 📦 2nd Card: Standard Ads Plan (Highlighted monetization Center)
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(79, 172, 254, 0.03)', border: '1px solid #4facfe', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(79, 172, 254, 0.05)', position: 'relative' }
                },
                    // Popular Badge
                    React.createElement('div', { style: { position: 'absolute', top: '-15px', right: '25px', background: '#4facfe', color: '#000', fontSize: '0.8rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' } }, 'Best Value'),
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: '#4facfe', margin: '0 0 10px 0', fontWeight: '700' } }, 'Standard Ads Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '20K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(79, 172, 254, 0.2)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Multi-network integration mixing Google AdSense with Adsterra networks.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Precision script setup for anti-block handling and premium popunder networks.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Optimized high-CTR placement maps for maximum programmatic revenue yield.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' } }, React.createElement('span', { style: { color: '#4facfe', fontWeight: 'bold' } }, '✓'), 'Asynchronous script tag tuning to ensure smooth page load metrics.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', background: '#4facfe', color: '#000', border: 'none' },
                        onClick: toContactForm('Standard Ads Plan', '20K PKR')
                    }, 'Select Standard Plan')
                ),

                // 📦 3rd Card: Premium Ads Plan
                React.createElement('div', {
                    style: { flex: '1 1 320px', maxWidth: '380px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '35px 25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }
                },
                    React.createElement('div', null,
                        React.createElement('h3', { style: { fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0' } }, 'Premium Ads Plan'),
                        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '25px' } },
                            React.createElement('span', { style: { fontSize: '2.2rem', fontWeight: '800', color: '#fff' } }, '35K'),
                            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem' } }, 'PKR / total')
                        ),
                        React.createElement('div', { style: { width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '25px' } }),

                        // Features List
                        React.createElement('ul', { style: { listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '16px' } },
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Full-scale global monetization architecture utilizing advanced Monetag networks.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Live programmatic A/B testing configurations across multi-tier ad tags.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Intricate CPM tier management systems paired with smart link fallback triggers.'),
                            React.createElement('li', { style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)' } }, React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold' } }, '✓'), 'Maximum revenue generation loops combined with comprehensive script testing.')
                        )
                    ),
                    React.createElement('button', {
                        className: 'card-btn',
                        style: { marginTop: '35px', width: '100%', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
                        onClick: toContactForm('Premium Ads Plan', '35K PKR')
                    }, 'Select Premium Plan')
                ),
            ), // <-- Ye aapke existing Grid Container ka closing bracket hai

            // ✨ UPGRADED SECTION: Deep Dive Detailed Breakdown (Added below cards)
            React.createElement('div', {
                style: { marginTop: '60px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }
            },
                React.createElement('h3', {
                    style: { fontSize: '1.8rem', fontWeight: '700', marginBottom: '30px', textAlign: 'center', color: '#4facfe' }
                }, 'Comprehensive Plan Breakdown & Strategy'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '30px' }
                },
                    // Detail Box 1: Basic Ads Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '01 / Basic Ads Plan — Strategic Breakdown'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'The Basic Plan is engineered specifically for content creators, bloggers, and emerging publishers looking to initiate stable, long-term monetization. We focus exclusively on standard Google AdSense deployment, integrating native code injections deep into your website’s core framework. By manually auditing your layout, we eliminate unpredictable Cumulative Layout Shifts (CLS), securing your core web vitals while establishing strategic ad units (Anchor, In-feed, and Multiplex). Additionally, we run comprehensive site-policy validation checks to protect your domain status and significantly reduce the probability of automated policy violations or sudden ad serving restrictions right from launch.'
                        )
                    ),

                    // Detail Box 2: Standard Ads Plan
                    React.createElement('div', {
                        style: { background: 'rgba(79, 172, 254, 0.02)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(79, 172, 254, 0.15)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#4facfe', marginBottom: '10px', fontWeight: '600' } }, '02 / Standard Ads Plan — High Yield Hybrid Strategy'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'Designed for established sites with consistent daily traffic, the Standard Plan implements a robust multi-network programmatic ecosystem. We configure a hybrid model combining Google AdSense’s premium contextual ads with Adsterra’s high-performing CPM direct-link sequences and specialized anti-block scripts. This approach completely bypasses basic ad-blocking extensions to maximize real-time inventory fill rates. By carefully zoning high-CTR zones (above-the-fold, mid-article break points, and post-container targets) and tuning custom asynchronous execution tags, we supercharge your gross programmatic revenue yield without degrading your platform’s underlying operational page-speed metrics.'
                        )
                    ),

                    // Detail Box 3: Premium Ads Plan
                    React.createElement('div', {
                        style: { background: 'rgba(255, 255, 255, 0.01)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }
                    },
                        React.createElement('h4', { style: { fontSize: '1.2rem', color: '#fff', marginBottom: '10px', fontWeight: '600' } }, '03 / Premium Ads Plan — Enterprise Global Architecture'),
                        React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6', fontSize: '0.95rem' } },
                            'The Premium Plan delivers an enterprise-grade global monetization architecture tailored for high-volume networks, viral portals, and multi-tier geo traffic. Utilizing state-of-the-art Monetag technology paired with intricate CPM floor management systems, we orchestrate dynamic, auto-optimizing script arrays. The integration deploys live programmatic A/B testing configurations that intelligently distribute ad requests based on the user’s active geographical location and device type. Featuring specialized fallback smart-links, native push alerts, interstitial scripts, and multi-tier safety layers, this plan creates an absolute revenue-generation loop designed to wring maximum profitability out of every single incoming network connection.'
                        )
                    )
                )
            ), // <-- Ye aapke existing Grid Container ka closing bracket hai

            // ✨ ENTERPRISE LAYER: Highly Detailed Breakdown Sections with Working Live Images
            React.createElement('div', {
                style: { marginTop: '80px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '60px' }
            },
                React.createElement('h2', {
                    style: { fontSize: '2.2rem', fontWeight: '800', marginBottom: '50px', textAlign: 'center', background: 'linear-gradient(135deg, #fff, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                }, 'Deep Dive Technical Architecture'),

                React.createElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '80px' }
                },

                    // 🎯 SECTION 1: BASIC PLAN EXTENDED
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#4facfe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 01 / Core Implementation'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Basic Plan: Google AdSense Structural Integrity'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Basic Plan is meticulously structured for standard, stable publishing environments. Rather than relying on automated plugins that inject bloated scripts, we perform vanilla, asynchronous code placements directly inside your template’s virtual DOM nodes. This level of precision guarantees zero impact on your rendering performance.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'We strictly calculate and enforce CSS aspect-ratio matching placeholders for all responsive banners. This completely mitigates Cumulative Layout Shift (CLS) issues, satisfying Google’s Core Web Vitals parameters while systematically eliminating the core triggers that cause automated policy deployment flags and ad serving limitations.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=80',
                                alt: 'AdSense Layout Optimization Matrix',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 1.1: Visual matrix profiling UI balance during dynamic ad container adjustments.')
                        )
                    ),

                    // ⚡ SECTION 2: STANDARD PLAN EXTENDED
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap-reverse', gap: '40px', alignItems: 'center', background: 'linear-gradient(90deg, rgba(79, 172, 254, 0.02), transparent)', padding: '30px', borderRadius: '24px', borderLeft: '3px solid #4facfe' }
                    },
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
                                alt: 'Hybrid Ad Network Optimization Loop',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 2.1: Multi-network real-time request-routing loop and high-CTR mapping.')
                        ),
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#4facfe', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 02 / Programmatic Yield Expansion'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Standard Plan: Hybrid Network Mediation Engineering'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'The Standard Plan implements a robust, high-yielding programmatic hybrid network framework. By cross-mediating institutional Google AdSense containers with premium Adsterra popunder tags and advanced anti-block script layers, we bypass typical browser-level ad blockers completely.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'This setup secures near 100% total fill-rate parameters across all global traffic segments. Every single layout zone undergoes detailed user behavior assessment maps (CTR targeting), ensuring the high-density direct scripts only render at moments of maximum interaction frequency to drive immediate scaling of programmatic CPM returns.'
                            )
                        )
                    ),

                    // 💎 SECTION 3: PREMIUM PLAN EXTENDED
                    React.createElement('div', {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }
                    },
                        React.createElement('div', { style: { flex: '1 1 450px' } },
                            React.createElement('div', { style: { color: '#ff0080', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '10px' } }, 'Phase 03 / Multi-Tier Monetization'),
                            React.createElement('h3', { style: { fontSize: '1.7rem', fontWeight: '700', color: '#fff', marginBottom: '20px' } }, 'Premium Plan: Global Scale Programmatic Engine'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem', marginBottom: '15px' } },
                                'Tailored directly for dynamic scale operations, high-velocity blogs, and viral entertainment platforms, the Premium Plan delivers an enterprise-grade global configuration. Built upon state-of-the-art Monetag SDK architectures, we organize dynamic script maps that perform live programmatic matching loops based on the incoming user’s geolocation tier and carrier metrics.'
                            ),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: '0.98rem' } },
                                'This creates complete coverage through interlocking layers of safe smart-links, custom native push scripts, and clean interstitial setups. Advanced CPM floor targets ensure your inventory is never sold short, extracting maximum financial value out of every millisecond of user connectivity.'
                            )
                        ),
                        React.createElement('div', {
                            style: { flex: '1 1 350px', maxWidth: '500px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }
                        },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80',
                                alt: 'Global Scale CPM Yield Dashboard',
                                style: { width: '100%', height: 'auto', borderRadius: '12px', opacity: '0.85', display: 'block' }
                            }),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '10px' } }, 'Fig 3.1: Enterprise multi-tier CPM automation tracking interface.')
                        )
                    )

                )
            ) // <-- Iske baad aapka main return element complete ho jayega
        )

    } else if (currentPage === 'portfolio') {

        // 💡 --- SIDE-BY-SIDE LAYOUT STYLES ---
        const detailBoxStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '30px 35px',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.8',
            textAlign: 'left',
            fontSize: '1.02rem',
            boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
            flex: '1',
            display: 'flex',
            alignItems: 'center',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)'
        };

        const groupStyle = {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'stretch', // Card aur Detail box dono ki height barabar rahegi
            gap: '30px',
            marginBottom: '40px',
            width: '100%',
            maxWidth: '1150px'
        };

        mainElement = React.createElement('main', {
            className: 'portfolio-page', // Cleaned class name
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },

            // 👑 ULTRA-PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya taaki card fluidly behave kare
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 20px',                       // Margin thoda kam kiya mobile spacing ke liye
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 20px',                        // Side padding mobile ke liye thodi kam ki
                    width: 'fit-content',
                    maxWidth: '92%',                             // Mobile screen se bahar nikalne se rokega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: 'clamp(1.2rem, 4.6vw, 2.3rem)', // Text lamba hone ki wajah se smooth flexible size lagaya
                        fontWeight: '800',
                        letterSpacing: '0.5px',                  // Letters ko tight space mein overlap hone se bachayega
                        textAlign: 'center',
                        margin: '0',
                        display: 'inline-flex',                  // inline-flex kiya taaki layout elements wrap na hon
                        alignItems: 'center',
                        gap: '8px',
                        whiteSpace: 'nowrap',                    // Kisi bhi haal mein text ko tootne nahi dega, hamesha ek line me rakhega
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Our Team Members Portfolio')
            ),

            React.createElement('p', {
                className: 'portfolio-sub-text',
                style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '50px', textAlign: 'center', maxWidth: '600px' }
            }, 'Meet our talented team of expert software engineers and developers driving digital innovation at Apex Code.'),

            // Main Container for Rows
            React.createElement('div', {
                className: 'portfolio-rows-container',
                style: { display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }
            },

                // 👨‍💻 ROW 1: Software Engineer Paras
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Card aur right panel ki lines completely symmetric rahengi
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: EXECUTIVE DEV LEAD PROFILE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(0, 242, 254, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center', // Profiles center text ke sath clean aur premium lagti hain
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Cyber Lead Cyan & Violet Flare Loop)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #00f2fe, #7928ca, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(0, 242, 254, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // TOP ROLE BADGE PLACEMENT
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', marginBottom: '25px' } },
                                React.createElement('div', {
                                    className: 'card-badge',
                                    style: {
                                        background: 'linear-gradient(45deg, rgba(0, 242, 254, 0.1), rgba(121, 40, 202, 0.1))',
                                        color: '#00f2fe',
                                        padding: '6px 16px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(0, 242, 254, 0.25)'
                                    }
                                }, 'Founder & CEO')
                            ),

                            // HOLOGRAPHIC EXECUTIVE IMAGE CONTAINER
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #00f2fe, #7928ca)',
                                    boxShadow: '0 10px 25px rgba(0, 242, 254, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'Pic.jpeg',
                                    alt: ' Engr. Paras Bruce',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // CORE TYPOGRAPHY
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Engr. Paras Bruce'),

                            React.createElement('p', {
                                style: { color: '#00f2fe', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'Full Stack Developer + SEO Specialist')
                        ),

                        // CONTRAST ACTION BUTTONS GRIDS
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            // Visit Profile: Solid Elite White Action Button
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toParasPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            // Contact: Frosted Glass Secondary Border Button
                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: AUTHENTIC TEXT PORTAL
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Subtle vertical cyber line aligning to the profile theme on the left inner boundary
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #7928ca, transparent)'
                            }
                        }),

                        'As the Lead Developer at Apex Code, Paras architects enterprise-grade web applications with a focus on absolute performance and clean code deployment. Specializing in end-to-end engineering, he seamlessly bridges frontend frameworks with intricate backend systems. Simultaneously, his advanced technical SEO integration models ensure that every digital pipeline developed is natively optimized for supreme visibility, search page dominance, and massive organic growth.'
                    )
                ),

                // 💻 ROW 2: Software Engineer Usman Nadeem
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Card aur right text content vertical sync mein rahenge
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: FRONTEND & UI DEV LEAD PROFILE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(255, 0, 128, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Cyber Pink to Amethyst Neon Track)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #ff0080, #7928ca, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(255, 0, 128, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // MULTI-BADGE ROW CONFIGURATION
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' } },
                                // Badge 1: UI Expert (Cyber Pink theme)


                                // Badge 2: Lead Developer (Cyan theme)
                                React.createElement('div', {
                                    className: 'card-badge dev-badge',
                                    style: {
                                        background: 'rgba(0, 242, 254, 0.08)',
                                        color: '#00f2fe',
                                        padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(0, 242, 254, 0.25)'
                                    }
                                }, 'Chief Operating Officer')
                            ),

                            // HOLOGRAPHIC CHROME IMAGE FRAME
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #ff0080, #7928ca)',
                                    boxShadow: '0 10px 25px rgba(255, 0, 128, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'alibhai.jpeg',
                                    alt: 'Alamdar Ahmed Khan',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // IDENTITY & TYPOGRAPHY
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Engr. Alamdar Ahmed Khan'),

                            React.createElement('p', {
                                style: { color: '#ff0080', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'FULL STACK DEVELOPER + SEO SPECIALIST')
                        ),

                        // CORE CTAs (Solid Action + Frosted Hybrid Ecosystem)
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            // Visit Profile: Clean Solid Light Target
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toUsmanPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            // Contact: Secondary Translucent Glass Control
                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: THE PREMIUM BIO LAYOVER
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Neon structural separator matching the primary component aesthetics
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #ff0080, transparent)'
                            }
                        }),

                        'Alamdar Ahmed Khan approaches software engineering with a strategic data-driven growth mindset. He focuses closely on aligning complex full-stack web architectures with advanced indexability paradigms. By deploying clean schematic structures, precise server configurations, and targeted algorithmic keyword mappings, he bridges the technical divide between robust script deployments and high search ranking sustainability.'
                    )
                ),

                // ✨ ROW 3: Software Engineer Saif Ur Rehman


                // 🚀 ROW 4: Software Engineer Abdul Nafay
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Card aur right panel vertical lines ko perfectly block-match rakhta hy
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: CMS & WORDPRESS DEV LEAD PROFILE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(121, 40, 202, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Cyber Violet to Electric Blue Flare)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #7928ca, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(121, 40, 202, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // HIGH-END MULTI-BADGE ROW SETUP
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' } },
                                // Badge 1: Developer


                                // Badge 2: Lead Developer
                                React.createElement('div', {
                                    className: 'card-badge lead-badge',
                                    style: {
                                        background: 'rgba(0, 242, 254, 0.08)',
                                        color: '#00f2fe',
                                        padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(0, 242, 254, 0.25)'
                                    }
                                }, 'Employed')
                            ),

                            // HOLOGRAPHIC GRAPHIC IMAGE RING
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #7928ca, #00f2fe)',
                                    boxShadow: '0 10px 25px rgba(121, 40, 202, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'nafay.jpeg',
                                    alt: 'Abdul Nafay',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // TYPOGRAPHY SCHEME
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Engr. Abdul Nafay'),

                            React.createElement('p', {
                                style: { color: '#ff0080', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'WordPress Developer')
                        ),

                        // ENTERPRISE PROFILE INTERACTIVE ACTIONS
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            // Visit Profile: Solid High-Contrast White Engine
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toAbdulNafayPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            // Contact: Translucent Architectural Button
                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: INFRASTRUCTURE CORE PORTAL
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Cyber Violet architectural vertical bar on left border inner alignment
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #7928ca, transparent)'
                            }
                        }),

                        'Abdul Nafay commands advanced CMS development loops, engineering optimized web nodes that scale efficiently under intense corporate traffic. He specializes in designing bespoke block patterns, configuring modular store infrastructures, and building completely responsive layouts. His optimization frameworks guarantee lightweight pages, solid security layers, and seamless functionality for global clients.'
                    )
                ),

                // 🔍 ROW 5: Software Engineer Abrar Jamshad
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Ensures perfectly matched dynamic heights between card and bio box
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: FULL STACK & SEO GROWTH ENGINEER
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(16, 185, 129, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Data Growth Emerald to Cyber Cyan Stream)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #10b981, #00f2fe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(16, 185, 129, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // HIGH-END INLINE MULTI-BADGE CONFIGURATION
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' } },
                                // Badge 1: Growth Expert (Emerald Matrix Shade)


                                // Badge 2: Lead Developer (Deep Sea Cyan Shade)
                                React.createElement('div', {
                                    className: 'card-badge lead-badge',
                                    style: {
                                        background: 'rgba(0, 242, 254, 0.08)',
                                        color: '#00f2fe',
                                        padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(0, 242, 254, 0.25)'
                                    }
                                }, 'Employed')
                            ),

                            // HOLOGRAPHIC DYNAMIC CYBER RING
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #10b981, #00f2fe)',
                                    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'abrar.jpeg',
                                    alt: 'Abrar Jamsed',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // CORE IDENTITY & TYPOGRAPHY SYSTEMS
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Engr. Abrar Jamshad'),

                            React.createElement('p', {
                                style: { color: '#00f2fe', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'Full Stack Developer + SEO Specialist')
                        ),

                        // ENTERPRISE ACTION BUTTON HOOKS
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            // Visit Profile: Solid High-Contrast White Engine
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toAbrarPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            // Contact: Translucent Architectural Node
                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: ALGORITHMIC BIO STORAGE PANEL
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Growth Emerald architectural vertical vector bar on inside left border alignment
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #10b981, transparent)'
                            }
                        }),

                        'Abrar approaches software engineering with a strategic data-driven growth mindset. He focuses closely on aligning complex full-stack web architectures with advanced indexability paradigms. By deploying clean schematic structures, precise server configurations, and targeted algorithmic keyword mappings, he bridges the technical divide between robust script deployments and high search ranking sustainability.'
                    )
                ),

                // ⚡ ROW 6: Software Engineer Hamza
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch', // Keeps both left card and right detail box dynamically locked to the same height
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: FULL STACK & BACKEND INFRASTRUCTURE LEAD PROFILE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(255, 0, 128, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (Backend Cluster Cyber Magenta Flare)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #ff0080, #7928ca, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(255, 0, 128, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // HIGH-END INLINE MULTI-BADGE ROW CONFIGURATION
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' } },
                                // Badge 1: Full Stack Dev (Cyber Pink Theme)


                                // Badge 2: Lead Developer (Deep Tech Violet Theme)
                                React.createElement('div', {
                                    className: 'card-badge lead-badge',
                                    style: {
                                        background: 'rgba(121, 40, 202, 0.08)',
                                        color: '#a855f7',
                                        padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(121, 40, 202, 0.25)'
                                    }
                                }, 'Employed')
                            ),

                            // HOLOGRAPHIC DYNAMIC CYBER RING
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #ff0080, #7928ca)',
                                    boxShadow: '0 10px 25px rgba(255, 0, 128, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'hamza.jpeg',
                                    alt: 'Hamza',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // IDENTITY & CORE TYPOGRAPHY SYSTEMS
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Engr. Hamza'),

                            React.createElement('p', {
                                style: { color: '#ff0080', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'Full Stack Developer')
                        ),

                        // ENTERPRISE ACTION BUTTON HOOKS
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            // Visit Profile: Solid High-Contrast White Engine
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toHamzaPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            // Contact: Translucent Architectural Node
                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: INFRASTRUCTURE AND BIO STORAGE PANEL
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Backend Magenta architectural vertical vector bar on inside left border alignment
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #ff0080, transparent)'
                            }
                        }),

                        'Hamza manages high-performance server configurations, relational schema distributions, and intricate data modeling processes. He builds scalable end-to-end data layers, integrating complex asynchronous operations with responsive client applications. His specialized database fine-tuning keeps response frequencies exceptionally brief, ensuring lag-free workflow synchronization.'
                    )
                ),

                // 🛡️ ROW 7: Software Engineer Ali
                React.createElement('div', {
                    style: {
                        ...groupStyle,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '30px',
                        alignItems: 'stretch',
                        width: '100%',
                        maxWidth: '900px',
                        marginTop: '30px',
                        marginBottom: '30px'
                    },
                    className: 'team-row-group'
                },
                    // LEFT CARD: QA EXPERT & SECURITY SHIELD PROFILE
                    React.createElement('div', {
                        className: 'service-card hyper-premium-card lead-profile-card',
                        style: {
                            background: 'rgba(10, 11, 18, 0.85)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(0, 242, 254, 0.02)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            padding: '40px 30px',
                            borderRadius: '32px',
                            textAlign: 'center',
                            flex: '0 0 350px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }
                    },
                        // 1. TOP HARDWARE ACCENT BAR (QA Precision Blue Stream)
                        React.createElement('div', {
                            style: {
                                position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                                background: 'linear-gradient(90deg, transparent, #00f2fe, #4facfe, transparent)',
                                filter: 'drop-shadow(0 2px 8px rgba(0, 242, 254, 0.8))'
                            }
                        }),

                        React.createElement('div', null,
                            // MULTI-BADGE CONFIGURATION
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' } },


                                React.createElement('div', {
                                    className: 'card-badge lead-badge',
                                    style: {
                                        background: 'rgba(121, 40, 202, 0.08)',
                                        color: '#a855f7',
                                        padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: '800',
                                        letterSpacing: '0.8px', textTransform: 'uppercase', border: '1px solid rgba(121, 40, 202, 0.25)'
                                    }
                                }, 'EMPLOYED')
                            ),

                            // DYNAMIC CYBER RING
                            React.createElement('div', {
                                style: {
                                    position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px',
                                    borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #00f2fe, #7928ca)',
                                    boxShadow: '0 10px 25px rgba(0, 242, 254, 0.25)'
                                }
                            },
                                React.createElement('img', {
                                    src: 'ali.jpeg',
                                    alt: 'Ali',
                                    style: {
                                        width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                                        display: 'block', background: '#0a0b12'
                                    }
                                })
                            ),

                            // TYPOGRAPHY
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '1.65rem', fontWeight: '900', letterSpacing: '-0.3px', marginBottom: '6px', marginTop: '0' }
                            }, 'Mr. Muhammad Ali'),

                            React.createElement('p', {
                                style: { color: '#00f2fe', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '25px', opacity: '0.9' }
                            }, 'Lead Software Tester + Frontend Developer')
                        ),

                        // BUTTONS
                        React.createElement('div', { style: { display: 'flex', gap: '12px', width: '100%' } },
                            React.createElement('button', {
                                className: 'card-btn enterprise-action',
                                onClick: toAliPortfolio,
                                style: {
                                    flex: '1', padding: '12px',
                                    background: '#fff', color: '#0a0b12',
                                    border: '1px solid #fff', borderRadius: '12px',
                                    fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer',
                                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.2s ease'
                                }
                            }, 'Visit Profile'),

                            React.createElement('a', {
                                href: 'mailto:book.apexcode@gmail.com',
                                className: 'card-btn secondary-frosted-action',
                                style: {
                                    flex: '1', padding: '12px', fontSize: '0.9rem', fontWeight: '800',
                                    color: '#fff', background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '12px',
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s ease', cursor: 'pointer'
                                }
                            }, 'Contact')
                        )
                    ),

                    // RIGHT DETAIL BOX: QA PROTOCOL STORAGE
                    React.createElement('div', {
                        style: {
                            ...detailBoxStyle,
                            flex: '1 1 450px',
                            background: 'rgba(15, 17, 26, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '32px',
                            padding: '40px 35px',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: '1rem',
                            lineHeight: '1.75',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            textAlign: 'left',
                            position: 'relative'
                        }
                    },
                        // Precision Blue vector bar
                        React.createElement('div', {
                            style: {
                                position: 'absolute', left: '0', top: '40px', bottom: '40px', width: '2px',
                                background: 'linear-gradient(to bottom, #00f2fe, transparent)'
                            }
                        }),

                        'Ali acts as the quality shield for Apex Code, maintaining absolute defense against system instabilities or interface flaws. He orchestrates manual inspection routines, designs comprehensive regression protocols, and validates script outputs against intensive performance parameters. His strict inspection pipeline ensures that deployments arrive perfectly secure, zero-bug, and ready for high-volume enterprise production.'
                    )
                ),
                // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                // 👥 PREMIUM TEAM SHOWCASE BLOCK (UPDATED IMAGES)
                // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

                React.createElement('div', {
                    style: {
                        width: '100%',
                        margin: '60px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '40px',
                        boxSizing: 'border-box',
                        padding: '0 clamp(15px, 3vw, 40px)'
                    },
                    className: 'premium-team-wrapper'
                },

                    // 🌟 PREMIUM TOP GRADIENT BORDER LINE ABOVE HEADING
                    React.createElement('div', {
                        style: {
                            width: '60%',
                            height: '2px',
                            background: 'linear-gradient(90deg, transparent 0%, #00f2fe 50%, transparent 100%)',
                            margin: '0 auto 30px auto',
                            opacity: '0.6'
                        }
                    }),

                    // 🌟 MAIN SECTION HEADING
                    React.createElement('div', {
                        style: {
                            width: '100%',
                            textAlign: 'center',
                            marginBottom: '30px'
                        }
                    },
                        React.createElement('h2', {
                            style: {
                                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                                fontWeight: '800',
                                color: '#ffffff',
                                letterSpacing: '1px',
                                margin: '0 0 15px 0',
                                background: 'linear-gradient(90deg, #ffffff 0%, #00f2fe 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }
                        }, 'Meet Our Elite Engineering Minds'),
                        React.createElement('p', {
                            style: {
                                fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                                color: 'rgba(255, 255, 255, 0.5)',
                                maxWidth: '600px',
                                margin: '0 auto',
                                lineHeight: '1.6'
                            }
                        }, 'The world-class developers, creative architects, and systems engineers dedicating absolute precision to building your digital reality.')
                    ),

                    // 👥 MEMBER 1: Lead Software Architect
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '30px',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.55) 0%, rgba(30, 41, 59, 0.35) 100%)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '24px',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 60px)',
                            boxSizing: 'border-box',
                            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.7)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 350px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop', // Working Corporate Tech Portrait
                                alt: 'Lead Software Engineer',
                                style: { width: '100%', height: 'clamp(250px, 30vw, 360px)', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.9)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1.5 1 400px', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#00f2fe', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: '700', marginBottom: '5px', letterSpacing: '0.5px' } }, '01 / Senior Systems & Full-Stack Architect'),
                            React.createElement('div', { style: { color: 'rgba(0, 242, 254, 0.85)', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' } }, 'Engineering Department'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: 'clamp(0.95rem, 1.1vw, 1.08rem)', marginBottom: '25px' } }, 'Specializing in complex algorithmic structures and heavy-load distributed backends. This engineering powerhouse translates primitive ideas into ultra-scalable enterprise systems, seamlessly managing clean data synchronization pipelines and high-concurrency microservices.'),
                            React.createElement('button', {
                                style: { padding: '12px 28px', background: 'transparent', color: '#fff', border: '1px solid #00f2fe', borderRadius: '30px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(0, 242, 254, 0.15)' }
                            }, 'View Technical Portfolio')
                        )
                    ),

                    // 👥 MEMBER 2: Creative Director
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '30px',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.55) 0%, rgba(30, 41, 59, 0.35) 100%)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '24px',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 60px)',
                            boxSizing: 'border-box',
                            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.7)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 350px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop', // Working Design Lead Portrait
                                alt: 'UI/UX Experience Lead',
                                style: { width: '100%', height: 'clamp(250px, 30vw, 360px)', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.9)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1.5 1 400px', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#ff0080', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: '700', marginBottom: '5px', letterSpacing: '0.5px' } }, '02 / Principal Experience Designer & Brand Strategist'),
                            React.createElement('div', { style: { color: '#ff0080', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' } }, 'Creative Direction'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: 'clamp(0.95rem, 1.1vw, 1.08rem)', marginBottom: '25px' } }, 'Fusing emotional behavioral design with extreme user empathy. Our design chief builds hyper-immersive user interfaces that transform simple browsing into memorable brand encounters, utilizing rigorous prototyping, interactive motion systems, and meticulous responsive layout design.'),
                            React.createElement('button', {
                                style: { padding: '12px 28px', background: 'transparent', color: '#fff', border: '1px solid #ff0080', borderRadius: '30px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(255, 0, 128, 0.15)' }
                            }, 'Explore Design Case Studies')
                        )
                    ),

                    // 👥 MEMBER 3: SEO Lead
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '30px',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.55) 0%, rgba(30, 41, 59, 0.3) 100%)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '24px',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 60px)',
                            boxSizing: 'border-box',
                            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.7)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 350px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop', // Working SEO Analyst Portrait
                                alt: 'SEO Growth Manager',
                                style: { width: '100%', height: 'clamp(250px, 30vw, 360px)', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.9)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1.5 1 400px', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#10b981', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: '700', marginBottom: '5px', letterSpacing: '0.5px' } }, '03 / Global Search Optimization & Growth Specialist'),
                            React.createElement('div', { style: { color: '#10b981', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' } }, 'Growth & Analytics'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: 'clamp(0.95rem, 1.1vw, 1.08rem)', marginBottom: '25px' } }, 'Our analytical data master maps deep search-engine algorithms to guarantee absolute organic domination. Through high-tier schematic setups, deep keyword taxonomy, and advanced search console performance auditing, domains are engineered to claim top rankings.'),
                            React.createElement('button', {
                                style: { padding: '12px 28px', background: 'transparent', color: '#fff', border: '1px solid #10b981', borderRadius: '30px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(16, 185, 129, 0.15)' }
                            }, 'Review Ranking Metrics')
                        )
                    ),

                    // 👥 MEMBER 4: Ad-Tech Engineer
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '30px',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.55) 0%, rgba(30, 41, 59, 0.35) 100%)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '24px',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 60px)',
                            boxSizing: 'border-box',
                            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.7)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 350px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop', // High Quality Professional Portrait
                                alt: 'Ad Integration Strategist',
                                style: { width: '100%', height: 'clamp(250px, 30vw, 360px)', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.9)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1.5 1 400px', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#eab308', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: '700', marginBottom: '5px', letterSpacing: '0.5px' } }, '04 / Ad-Tech Infrastructure & Revenue Engineer'),
                            React.createElement('div', { style: { color: '#eab308', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' } }, 'Monetization Department'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: 'clamp(0.95rem, 1.1vw, 1.08rem)', marginBottom: '25px' } }, 'Maximizing yield optimization with flawless execution. This specialist deploys custom header-bidding scripts, handles direct programmatic server-side pipelines, and perfectly structures high-value ad placements without breaking layout stability or user engagement metrics.'),
                            React.createElement('button', {
                                style: { padding: '12px 28px', background: 'transparent', color: '#fff', border: '1px solid #eab308', borderRadius: '30px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(234, 179, 8, 0.15)' }
                            }, 'See Revenue Case Studies')
                        )
                    ),

                    // 👥 MEMBER 5: Cloud Security Expert
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '30px',
                            width: '100%',
                            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.55) 0%, rgba(30, 41, 59, 0.35) 100%)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '24px',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 60px)',
                            boxSizing: 'border-box',
                            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.7)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 350px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop', // Secure Server Expert Portrait
                                alt: 'DevOps Security Specialist',
                                style: { width: '100%', height: 'clamp(250px, 30vw, 360px)', objectFit: 'cover', borderRadius: '16px', filter: 'brightness(0.9)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1.5 1 400px', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'left' } },
                            React.createElement('h4', { style: { color: '#a855f7', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: '700', marginBottom: '5px', letterSpacing: '0.5px' } }, '05 / Principal DevOps Engineer & Cyber Security Lead'),
                            React.createElement('div', { style: { color: '#a855f7', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' } }, 'Cloud Operations'),
                            React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', fontSize: 'clamp(0.95rem, 1.1vw, 1.08rem)', marginBottom: '25px' } }, 'The digital guardian safeguarding server-side data infrastructure. Controlling strict CI/CD zero-downtime integration pipelines, cloud firewalls, and active multi-threat system monitoring to guarantee total network isolation and bulletproof platform safety.'),
                            React.createElement('button', {
                                style: { padding: '12px 28px', background: 'transparent', color: '#fff', border: '1px solid #a855f7', borderRadius: '30px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 0 15px rgba(168, 85, 247, 0.15)' }
                            }, 'Audit Infrastructure Safety')
                        )
                    )
                )
            )
        )


    } else if (currentPage === 'contact-form') {

        // Premium Dark Glassmorphism Input Styling
        const inputStyle = {
            width: '100%',
            padding: '14px 18px',
            margin: '12px 0',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(5px)'
        };

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: {
                padding: '40px 20px',
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }
        },
            // Back Button with Subtle Glow
            React.createElement('button', {
                className: 'card-btn',
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.3)' },
                onClick: (e) => { e.preventDefault(); setCurrentPage(sourcePlansPage); } // ✅ Sahi service ke plans page per wapis
            }, '← Back to Plans'),

            // Gradient Animated Heading
            // Gradient Animated Heading// 👑 PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' ko hata kar 'flex' kiya taaki screen width ke mutabiq adjust ho
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 10px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 20px',                        // Mobile par safe space ke liye side padding thodi kam ki (32px -> 20px)
                    width: 'fit-content',
                    maxWidth: '92%',                             // Box ko mobile screen se bahar nikalne se rokega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        display: 'inline-block',
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: '#00f2fe', // ✅ Fallback: agar gradient-clip fail ho to text solid cyan mein dikhega, ghayab nahi hoga
                        WebkitTextFillColor: 'transparent',
                        margin: '0',
                        fontSize: 'clamp(1.2rem, 5vw, 2.5rem)',
                        fontWeight: '800',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Complete Your Order')
            ),

            React.createElement('p', {
                className: 'services-sub-text',
                style: { color: 'rgba(255,255,255,0.7)', marginBottom: '40px' }
            }, 'Please provide your project details below to launch your next big thing.'),

            // 🚀 PREMIUM UNIFIED CARD — FORM + IMAGE EK HI GLASS CONTAINER MEIN
            React.createElement('div', {
                style: {
                    position: 'relative',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                    width: '100%',
                    maxWidth: '1000px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                    background: 'linear-gradient(145deg, rgba(25,25,38,0.75), rgba(10,10,16,0.85))',
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)'
                }
            },
                // ✨ Ambient glow blobs — premium lighting touch
                React.createElement('div', {
                    style: {
                        position: 'absolute', top: '-70px', left: '-70px', width: '200px', height: '200px',
                        background: 'radial-gradient(circle, rgba(0,242,254,0.25), transparent 70%)',
                        filter: 'blur(10px)', pointerEvents: 'none', zIndex: 0
                    }
                }),
                React.createElement('div', {
                    style: {
                        position: 'absolute', bottom: '-80px', right: '-80px', width: '220px', height: '220px',
                        background: 'radial-gradient(circle, rgba(255,0,128,0.22), transparent 70%)',
                        filter: 'blur(15px)', pointerEvents: 'none', zIndex: 0
                    }
                }),

                // 💎 LEFT: FORM
                React.createElement('form', {
                    onSubmit: handleFormSubmit,
                    style: {
                        flex: '1 1 400px',
                        padding: '48px 42px',
                        boxSizing: 'border-box',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    // Hidden Fields for FormSubmit
                    React.createElement('input', { type: 'hidden', name: '_captcha', value: 'false' }),
                    React.createElement('input', { type: 'hidden', name: '_subject', value: '🚀 New Apex Code Order Received!' }),

                    // Auto-filled Plan & Price (Jo user badal nahi sakta)
                    React.createElement('input', {
                        type: 'text',
                        name: 'Selected_Plan',
                        value: `${selectedPlan.name} (${selectedPlan.price})`,
                        readOnly: true,
                        style: { ...inputStyle, background: 'rgba(0, 242, 254, 0.1)', color: '#00f2fe', fontWeight: 'bold', border: '1px solid #00f2fe' }
                    }),

                    // Baqi wahi purane fields
                    React.createElement('input', { type: 'text', name: 'Name', placeholder: '👤 Full Name', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'tel', name: 'WhatsApp', placeholder: '💬 WhatsApp Number', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'email', name: 'Email', placeholder: '✉️ Email Address', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'text', name: 'Country', placeholder: '🌐 Your Country', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'text', name: 'WebsiteType', placeholder: '💻 Website Type (e.g. Portfolio, E-commerce)', required: true, style: inputStyle }),

                    React.createElement('button', {
                        type: 'submit',
                        className: 'card-btn',
                        style: { width: '100%', marginTop: '25px', padding: '14px', fontSize: '18px', fontWeight: '600', background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 128, 0.35)' }
                    }, 'Order Now 🚀')
                ),

                // 🎨 RIGHT: IMAGE
                React.createElement('div', {
                    style: {
                        flex: '1 1 380px',
                        minHeight: '420px',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    React.createElement('img', {
                        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
                        alt: 'Apex Code Order Illustration',
                        style: {
                            position: 'absolute', inset: 0,
                            width: '100%', height: '100%',
                            objectFit: 'cover',
                            filter: 'brightness(0.85) contrast(1.15) saturate(1.1)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(100deg, rgba(12,12,20,0.9) 0%, rgba(12,12,20,0.15) 35%, transparent 60%)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            opacity: 0.6
                        }
                    })
                )
            ) // Unified Card ends here
        );
    } else if (currentPage === 'paras-portfolio') {
        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',                             // Grid/Table issues se bachne ke liye flexbox select kiya
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 20px',                        // Mobile par safe layout cushioning ke liye padding
                        maxWidth: '95%',                             // Card mobile screen edges ke andar hi compact rahega
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'Pic.jpeg',
                        alt: 'Paras Bruce',
                        style: {
                            width: 'clamp(100px, 25vw, 130px)',      // Mobile par automatic choti ho kar perfectly adjust ho jayegi
                            height: 'clamp(100px, 25vw, 130px)',     // Image square ratio maintain rakhegi circular filter ke sath
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',                    // Spacing mobile layout ke liye thodi optimal ki
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.8rem, 6vw, 2.8rem)',  // Name heading desktop par full 2.8rem aur mobile par auto-scale down hogi
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Engr. Paras Bruce'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(1rem, 4vw, 1.2rem)',    // Designation ka font size fluid kiya taaki single/clean layout wrap ho
                            letterSpacing: '0.5px',                  // Letters spacing choti screen ke liye track compact ki
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Engineer & Full-Stack Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',                       // Clean horizontal margins text structure ke liye
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.95rem, 3.5vw, 1.05rem)', // Bio description paragraph responsive adjustment
                            lineHeight: '1.5',
                            padding: '0 10px'                        // Side bleeding protection for low-res devices
                        }
                    }, 'Specializing in dynamic web scaling, automated API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend Architecture: '), 'Robust logic management using modular micro-frameworks linked with dynamic runtime clusters.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend Engineering: '), 'Declarative UI rendering pipelines built with modular frameworks for absolute rendering smoothness.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Mastery: '), 'Intricate structure management on distributed clouds (Render, Vercel) alongside live database setups (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Optimizing platform tracking systems using precision script structures and search ranking metrics.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/paras_in_10?igsh=Nm03bXFueW4zbjZk',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1EPaLZESDy/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: 'https://www.threads.com/@paras_in_10',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/paras-bruce-062610343?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Javascript: '), 'Strong expertise in implementing complex, declarative client-side logic and managing high-performance asynchronous state operations.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'React.JS: '), 'Advanced capability in building modular, reusable component systems and interactive, real-time user interfaces.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Python: '), 'Specialized in developing robust backend micro-frameworks, customized regex structures, and automated data processing logic.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Masters: '), 'Ilma University (2026 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Ilma University (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'Ziauddin Board (2020 - 2022)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Mathematics City Grammar School (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'As the Founder and CEO of Apex Code, I drive the companys strategic vision while actively architecting core platforms as a Full Stack Developer'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Codex Venture: '), 'Previously worked as a Full Stack Developer at Codex Venture, handling end-to-end web development and engineering scalable digital solutions. .'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (30-April-2025 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Codex Venture (01-Feb-2024 - 05-March-2025)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"GlyphHuman" – AI Text Humanizer & Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Core Purpose: '), 'A web-based application designed to convert robotic, AI-generated text into a natural, human-like writing style and analyze text to calculate AI probability scores.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Detector Engine: '), 'Uses a customized rule-based algorithm in Python to check keyword density (tracking words like delve, moreover, tapestry), vocabulary richness, and sentence length patterns to output an AI vs. Human percentage.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Humanizer Engine: '), 'Utilizes pure Python and regex logic instead of a heavy AI model. It works by randomly replacing robotic phrases with casual human synonyms and altering long sentence structures to mimic natural human writing flow ("burstiness").'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Frontend Features: '), 'A multi-view React interface featuring real-time word/character counters, side-by-side input and output fields, instant clipboard copying, and an integrated contact form powered by Formspree.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Privacy & Protection: '), 'Relies on a strict zero-persistence privacy policy, meaning user text data is processed instantly through the Flask backend API and never stored or logged.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask API / React.js / Python / Regex'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://glyphhuman.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 Visit Website')
                    )
                ),
                // Project Node 1: Lets Detect - Fake News Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(0, 242, 254, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"Lets Detect" – Fake News Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(0, 242, 254, 0.1)', color: '#00f2fe', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Live System')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Core Purpose: '), 'An AI-powered portal designed to identify fake news, rumors, and misinformation, specifically optimized for English and Urdu contexts.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'The AI Engine: '), 'Utilizes an 8-Layer Hybrid AI Engine that scans text to calculate a fake news score based on clickbait, conspiracies, emotional triggers, and pseudoscience.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Source Verification: '), 'The system automatically checks news links against trusted domains (like Dawn, Geo, BBC) and flags known unreliable sources.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Image Scanning (OCR): '), 'Integrates Tesseract.js to extract and verify text directly from uploaded screenshots or news images.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Security & Privacy: '), 'Features a secure OTP email login and a strict zero-persistence privacy policy that discards user data immediately after scanning.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask (Backend) / React.js (Frontend) / MongoDB'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://letsdetect.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#00f2fe',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #00f2fe',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#00f2fe'; e.target.style.borderBottomColor = '#00f2fe'; }
                        }, '🔗 Visit Website')
                    )
                ),
                // Project Node 3: Resume Pro – All-in-One Productivity Suite
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(168, 85, 247, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, 'Resume Pro – All-in-One Productivity Suite'),
                        React.createElement('span', { style: { background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Core Platform')
                    ),

                    // Core Advantage Highlight
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', margin: '0 0 15px 0', fontStyle: 'italic', borderLeft: '3px solid #a855f7', paddingLeft: '12px' } },
                        'An all-in-one, browser-based productivity suite designed for job seekers, creators, and professionals. Runs 100% locally in the browser—no data is ever sent to a server, ensuring absolute speed and complete user privacy.'
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Interactive Resume Builder: '), 'A split-screen interface featuring live side-by-side rendering, multi-template switching (Modern, Classic, Minimalist), an integrated education tracker, and seamless ATS-friendly PDF exports.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'LinkedIn Banner Studio: '), 'A built-in graphic canvas built to structure high-definition professional banners using dynamic background gradients and customizable geometric layouts.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, '4K Logo Designer: '), 'A rapid branding utility featuring multi-layout adjustments (stacked, horizontal, icon-only) exporting ultra-sharp 4K graphic files with absolute alpha transparency.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Word-to-PDF Converter: '), 'A high-speed drag-and-drop file processing pipeline that instantly converts complex Microsoft Word (.docx) formats into clean, structured PDFs entirely client-side.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Rich Text Document Editor: '), 'An embedded micro-word processor providing direct inline styling, formatting blocks, and instant raw downloads into standard .docx formats.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Zip & Unzip Utilities: '), 'A browser-based archive layer allowing instant granular extraction of individual compressed assets or compilation of multiple data layers into a zipped bundle.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: React.js / Client-Side Web APIs / HTML5 Canvas / JSZip'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#a855f7',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #a855f7',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#a855f7'; e.target.style.borderBottomColor = '#a855f7'; }
                        }, '🔗 Visit Website')
                    )
                ),
                // Project Node 4: Quickkit – Gamified Assessment & Trivia Platform
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(16, 185, 129, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, 'Quickkit – Gamified Assessment & Trivia Platform'),
                        React.createElement('span', { style: { background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Gamified System')
                    ),

                    // Core Purpose
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', margin: '0 0 15px 0' } },
                        'A Gamified Multi-Category Assessment & Trivia Platform designed to test users across a vast range of academic, professional, and pop-culture subjects.'
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, '14 Diverse Quiz Categories: '), 'Offers specialized assessments in fields like Web Development (Coder Quiz), Teaching Pedagogy, English Grammar, Mathematics, Sciences (Physics, Chemistry, Biology), Commerce, Pre-Engineering, Psychology, General Knowledge, and Entertainment.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Progressive Difficulty Matrix: '), 'Every topic features a 3-tier round system mapping from Basic/Easy, Intermediate/Medium, to Advanced/Hard.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Strict Gatekeeping Mechanic: '), 'To keep things challenging, users must score at least 8 out of 10 in their current round to unlock the consecutive higher-difficulty level.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Performance Auditing: '), 'Features an automated Efficiency Report at the end of the assessment, calculating overall accuracy percentages and providing broken-down performance metrics for each level.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Modern UI Architecture: '), 'Built with a glassmorphism theme (glass-calc-card), featuring real-time responsive progress bars and seamless state navigation.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: React.js / Responsive UI State Architecture / CSS Glassmorphism'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://quickkit.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#10b981',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #10b981',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#10b981'; e.target.style.borderBottomColor = '#10b981'; }
                        }, '🔗 Visit Website')
                    )
                ),

            )
        );
    } else if (currentPage === 'usman-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 15px',                        // Padding thodi mazeed optimize ki mobile edges ke liye
                        maxWidth: '95%',
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'alibhai.jpeg',
                        alt: 'Alamdar Ahmed Khan',
                        style: {
                            width: 'clamp(90px, 22vw, 130px)',      // Mobile par size thoda aur streamline kiya taaki space bache
                            height: 'clamp(90px, 22vw, 130px)',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.2rem, 5.5vw, 2.4rem)', // Font scale ko thoda scale-down kiya taaki ek line me fit aye
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            whiteSpace: 'nowrap',                    // STRICT LOCK: Kisi bhi haal me text 2 lines me nahi tootega
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Engr. Alamdar Ahmed Khan'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(0.9rem, 3.8vw, 1.2rem)', // Isko bhi balance kiya heading ke mutabiq
                            letterSpacing: '0.5px',
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Engineer & Full-Stack Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.9rem, 3.5vw, 1.05rem)',
                            lineHeight: '1.5',
                            padding: '0 5px'
                        }
                    }, 'Specializing in dynamic web scaling, automated API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend & CMS Architecture: '), 'Robust WordPress ecosystem management utilizing custom theme development, bespoke plugin architecture, and optimized server-side logic for high-scale performance.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend Engineering: '), 'Pixel-perfect UI/UX pipelines built with modern frontend frameworks and semantic CSS, ensuring absolute rendering smoothness and lightning-fast page load speeds.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Deployment: '), 'Scalable infrastructure mastery with live cloud-database integration (MongoDB Atlas) and enterprise-grade deployment workflows across high-speed platforms (Vercel, Render, managed hosting).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Advanced SEO and traffic optimization using data-driven tracking scripts, search ranking intelligence, and conversion-focused monetization architecture for maximum revenue yield.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/alamdarkhann?igsh=MTBnN3UyZTA0d2U3Yw==',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1GzEbdq5fr/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: '#',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: '#',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Laravel: '), 'Strong expertise in architecting complex, scalable enterprise applications with Laravel, optimizing Eloquent ORM queries, and implementing high-performance asynchronous state operations via queues, redis caching, and background workers.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'PHP: '), 'Proactive in writing secure, highly optimized PHP logic, implementing complex business workflows, and integrating seamless third-party APIs for enterprise-grade solutions.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Masters: '), 'Karachi University (2020 - 2022)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Karachi University (2017 - 2019)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'Sindh Board (2014 - 2016)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Sindh Board (2012 - 2014)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'As A Cheif Operating Officer of Apex Code, I drive the companys strategic vision while actively architecting core platforms.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Vision Tech: '), 'Previously worked as a Full Stack Developer at Vision Tech, handling end-to-end web development and engineering scalable digital solutions.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (30-June-2026 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Visio Tech (01-Nov-2017 - 05-Nov-2019)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, 'Optico4u — Premium Eyewear in Pakistan'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'AI Face Shape Detector: '), 'A smart visual utility that maps facial ratios in seconds to instantly identify face shapes and recommend the most flattering frame styles.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Virtual Try-On Layer: '), 'A browser-based interactive canvas allowing users to preview frames instantly on a live layout before purchase.'
                        ),

                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Prescription Lens Builder: '), 'A streamlined configuration interface for inputting optical data, uploading prescriptions, and selecting specialized coatings (Blue-Cut, Anti-Glare).'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Geometric Style Catalog: '), 'A structured product architecture that filters premium, high-durability eyewear by precise shapes (Aviator, Cat-Eye, Square).'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Risk-Free Buying Warranty: '), 'A built-in customer protection ecosystem offering a 6-month product warranty, 7-day easy returns, and live shipment tracking.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Code-Base Development'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://optico4u.pk/',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 Visit Website')
                    )
                ),

            )
        );
    } else if (currentPage === 'abdulnafay-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',                             // Layout block chain se flexbox runtime par shift kiya
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 20px',                        // Content padding structural buffering mobile ke liye optimize ki
                        maxWidth: '95%',                             // Mobile device boundaries ke andar template safe rahega
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'nafay.jpeg',                           // Nafay Bhai ka asset pointer update ho gaya hai
                        alt: 'Abdul Nafay',
                        style: {
                            width: 'clamp(100px, 25vw, 130px)',      // Responsive viewports compression track matrix
                            height: 'clamp(100px, 25vw, 130px)',     // Circle overflow filter system lock
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',                    // Layout tracking compact kiya
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.7rem, 5.8vw, 2.8rem)', // Display grid font spacing compression code
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Engr. Abdul Nafay'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(1rem, 4vw, 1.2rem)',    // Title string scale logic mapping
                            letterSpacing: '0.5px',                  // Clean multi-device text rendering optimization
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Wordpress Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.95rem, 3.5vw, 1.05rem)', // Bio description layout text viewport fluid
                            lineHeight: '1.5',
                            padding: '0 10px'                        // Edge alignment safe space protection filter
                        }
                    }, 'Specializing in dynamic WordPress scaling, automated REST/GraphQL API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures, decoupled (headless) solutions, and custom plugin architectures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend Engineering: '), 'rchitecting robust, decoupled WordPress backends using custom REST/GraphQL APIs, optimized hooks, and scalable data pipelines for seamless third-party and mobile app integrations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'WordPress Engineering: '), 'Declarative UI workflows built with React-driven Gutenberg blocks and modular frameworks for absolute rendering smoothness and optimized Core Web Vitals.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Mastery: '), 'Intricate structure management on distributed clouds (Render, Vercel) alongside live database setups (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Optimizing platform tracking systems using precision script structures and search ranking metrics.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/uurr_spidey?igsh=MXR4eGhrcXYyYzFjMw==',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1JpMTRHay5/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: '#',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/abdul-nafay-442473246?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'WordPress: '), 'Declarative UI workflows built with React-driven Gutenberg blocks and modular frameworks for absolute rendering smoothness and optimized Core Web Vitals.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),


                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Ilma University (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'Board Of intermidite & Secondry Education, Hyderabad (2019 - 2021)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Board Of Secondry Education Karachi (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'As a Lead WordPress Developer at Apex Code, I drive the technical execution of platform strategies while actively architecting core full-stack systems and custom WordPress architectures.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Hexsoltexh: '), 'I am a dedicated WordPress Developer with over 1 year of professional experience in designing and developing modern, responsive, and user-friendly websites. I have successfully worked on 50+ live websites, delivering high-quality solutions for clients across different industries.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (30-May-2026 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Hexsoltexh (01-June-2025 - Present)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"GlyphHuman" – AI Text Humanizer & Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Core Purpose: '), 'A web-based application designed to convert robotic, AI-generated text into a natural, human-like writing style and analyze text to calculate AI probability scores.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Detector Engine: '), 'Uses a customized rule-based algorithm in Python to check keyword density (tracking words like delve, moreover, tapestry), vocabulary richness, and sentence length patterns to output an AI vs. Human percentage.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Humanizer Engine: '), 'Utilizes pure Python and regex logic instead of a heavy AI model. It works by randomly replacing robotic phrases with casual human synonyms and altering long sentence structures to mimic natural human writing flow ("burstiness").'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Frontend Features: '), 'A multi-view React interface featuring real-time word/character counters, side-by-side input and output fields, instant clipboard copying, and an integrated contact form powered by Formspree.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Privacy & Protection: '), 'Relies on a strict zero-persistence privacy policy, meaning user text data is processed instantly through the Flask backend API and never stored or logged.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask API / React.js / Python / Regex'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://glyphhuman.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 Visit Website')
                    )
                ),

            )
        );
    } else if (currentPage === 'abrar-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',                             // Block chain se pure flexbox par shift kiya vertical architecture ke liye
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 20px',                        // Layout cushioning takay mobile display tight na ho
                        maxWidth: '95%',                             // Card browser grid ke mutabiq screen borders me compress ho sakega
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'abrar.jpeg',                           // Abrar Bhai ka profile image mapping path
                        alt: 'Abrar Jamshed',
                        style: {
                            width: 'clamp(100px, 25vw, 130px)',      // Small screens par automatic downscale tracking matrix
                            height: 'clamp(100px, 25vw, 130px)',     // Circle alignment ratio square to round safe zone
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',                    // Bottom spacing text compression layout optimal kiya
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.7rem, 5.8vw, 2.8rem)', // Viewport variable mapping taaki name string screen width ke sath wrap ho
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Engr. Abrar Jamshed'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(1rem, 4vw, 1.2rem)',    // Title string scales optimized for compact display tracking
                            letterSpacing: '0.5px',                  // Clean multi-device layout tracking
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Engineer & Full-Stack Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.95rem, 3.5vw, 1.05rem)', // Paragraph description text adaptive typography tracking
                            lineHeight: '1.5',
                            padding: '0 10px'                        // Border bleeding margin safety layer
                        }
                    }, 'Specializing in dynamic web scaling, automated API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend Architecture: '), 'Robust logic management using modular micro-frameworks linked with dynamic runtime clusters.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend Engineering: '), 'Declarative UI rendering pipelines built with modular frameworks for absolute rendering smoothness.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Mastery: '), 'Intricate structure management on distributed clouds (Render, Vercel) alongside live database setups (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Optimizing platform tracking systems using precision script structures and search ranking metrics.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/abrardevil?igsh=MXFpZ2Y0cWR6ODd6eQ==',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/17nhqSXjm4/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: 'https://www.threads.com/@abrardevil',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/abrar-jamshed-994030265?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Javascript: '), 'Strong expertise in implementing complex, declarative client-side logic and managing high-performance asynchronous state operations.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'React.JS: '), 'Advanced capability in building modular, reusable component systems and interactive, real-time user interfaces.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Python: '), 'Specialized in developing robust backend micro-frameworks, customized regex structures, and automated data processing logic.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),


                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Ilma University (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'SSAT Degree College (2020 - 2022)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'City Grammar School (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'Worked as a Full Stack Developer at Apex Code, handling end-to-end web development and engineering scalable digital solutions.'),


                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (30-April-2026 - Present)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"GlyphHuman" – AI Text Humanizer & Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Core Purpose: '), 'A web-based application designed to convert robotic, AI-generated text into a natural, human-like writing style and analyze text to calculate AI probability scores.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Detector Engine: '), 'Uses a customized rule-based algorithm in Python to check keyword density (tracking words like delve, moreover, tapestry), vocabulary richness, and sentence length patterns to output an AI vs. Human percentage.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Humanizer Engine: '), 'Utilizes pure Python and regex logic instead of a heavy AI model. It works by randomly replacing robotic phrases with casual human synonyms and altering long sentence structures to mimic natural human writing flow ("burstiness").'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Frontend Features: '), 'A multi-view React interface featuring real-time word/character counters, side-by-side input and output fields, instant clipboard copying, and an integrated contact form powered by Formspree.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Privacy & Protection: '), 'Relies on a strict zero-persistence privacy policy, meaning user text data is processed instantly through the Flask backend API and never stored or logged.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask API / React.js / Python / Regex'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://glyphhuman.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 Visit Website')
                    )
                ),

            )
        );
    }
    else if (currentPage === 'hamza-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',                             // Layout chain ko flexbox matrix me migrate kiya
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 20px',                        // Responsive padding structural tracking
                        maxWidth: '95%',                             // Card outer boundary layout control
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'hamza.jpeg',                           // Asset path update ho gaya hai
                        alt: 'Hamza',
                        style: {
                            width: 'clamp(100px, 25vw, 130px)',      // Small viewports par fluid responsive downscaling
                            height: 'clamp(100px, 25vw, 130px)',     // Circle frame ratio constant lock
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',                    // Bottom gap spacing criteria optimal kiya
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.7rem, 5.8vw, 2.8rem)', // Viewport variable mapping taaki name mobile par single line me safely compact ho sake
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Engr. Hamza'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(1rem, 4vw, 1.2rem)',    // Designation text dynamic compression track
                            letterSpacing: '0.5px',                  // Crisp screen rendering criteria
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Engineer & Full-Stack Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.95rem, 3.5vw, 1.05rem)', // Adaptive reading bio setup
                            lineHeight: '1.5',
                            padding: '0 10px'                        // Screen corner bleeding protective system
                        }
                    }, 'Specializing in dynamic web scaling, automated API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend Architecture: '), 'Robust logic management using modular micro-frameworks linked with dynamic runtime clusters.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend Engineering: '), 'Declarative UI rendering pipelines built with modular frameworks for absolute rendering smoothness.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Mastery: '), 'Intricate structure management on distributed clouds (Render, Vercel) alongside live database setups (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Optimizing platform tracking systems using precision script structures and search ranking metrics.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/ham_zii_sardar?igsh=MWkxY3Qxbm53cWF1bA==',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1DDJAuQc4Z/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: '#',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/hamza-sardar-00a395353?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Javascript: '), 'Strong expertise in implementing complex, declarative client-side logic and managing high-performance asynchronous state operations.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'React.JS: '), 'Advanced capability in building modular, reusable component systems and interactive, real-time user interfaces.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Python: '), 'Specialized in developing robust backend micro-frameworks, customized regex structures, and automated data processing logic.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Ilma University (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'SM Science College (2020 - 2022)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Iqra Huffaz Boys Secondary School (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'Working as a Full-Stack Developer at Apex Code, specializing in scalable web solutions.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (5-April-2026 - Present)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"GlyphHuman" – AI Text Humanizer & Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Core Purpose: '), 'A web-based application designed to convert robotic, AI-generated text into a natural, human-like writing style and analyze text to calculate AI probability scores.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Detector Engine: '), 'Uses a customized rule-based algorithm in Python to check keyword density (tracking words like delve, moreover, tapestry), vocabulary richness, and sentence length patterns to output an AI vs. Human percentage.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Humanizer Engine: '), 'Utilizes pure Python and regex logic instead of a heavy AI model. It works by randomly replacing robotic phrases with casual human synonyms and altering long sentence structures to mimic natural human writing flow ("burstiness").'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Frontend Features: '), 'A multi-view React interface featuring real-time word/character counters, side-by-side input and output fields, instant clipboard copying, and an integrated contact form powered by Formspree.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Privacy & Protection: '), 'Relies on a strict zero-persistence privacy policy, meaning user text data is processed instantly through the Flask backend API and never stored or logged.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask API / React.js / Python / Regex'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://glyphhuman.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 Visit Website')
                    )
                ),


            )
        );
    }
    else if (currentPage === 'ali-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',                             // Layout chain ko standard flexbox mein migrate kiya
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 20px',                        // Layout cushioning taaki edges tight na laghein
                        maxWidth: '95%',                             // Card outer boundary screen layout control
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('img', {
                        src: 'ali.jpeg',                             // Asset path yahan map ho gaya hai
                        alt: 'Ali',
                        style: {
                            width: 'clamp(100px, 25vw, 130px)',      // Small viewports par automatic fluid downscaling
                            height: 'clamp(100px, 25vw, 130px)',     // Circle frame ratio tight lock
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',                    // Spacing matrix mobile ke liye adjust kiya
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
                            display: 'inline-block'
                        }
                    }),
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(1.7rem, 5.8vw, 2.8rem)', // Name text mobile scales par bina line wrap hue set rahega
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: '1.2'
                        }
                    }, 'Mr. Muhammad Ali'),
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(1rem, 4vw, 1.2rem)',    // Title text dynamic screens ko trace karega
                            letterSpacing: '0.5px',                  // Clean line rendering compression filter
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Tester + Frontend Developer'),
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(0.95rem, 3.5vw, 1.05rem)', // Bio paragraph block layout responsive adjustment
                            lineHeight: '1.5',
                            padding: '0 10px'                        // Screen corner bleeding protective framework
                        }
                    }, 'Specializing in automated test architecture, performance scaling validation, and enterprise cloud deployment testing. Passionate about verifying intelligent core logic structures to optimize processing speeds and ensure flawless web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend & API Testing: '), 'Validating robust logic management and micro-framework integrations through automated integration testing and dynamic runtime cluster monitoring.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend & UI Testing: '), 'Implementing declarative UI testing pipelines and automated visual regressions on modular frameworks to guarantee absolute rendering smoothness and flawless UX.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Testing: '), 'Stress-testing intricate infrastructure setups on distributed clouds (Render, Vercel) alongside executing data integrity and load validation on live database systems (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Tracking & Performance Analytics Testing: '), 'Verifying platform tracking systems, pixel setups, and analytics triggers using precision script testing tools while auditing search ranking metrics for optimal performance.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/m_ali8642?utm_source=qr&igsh=NDQ0d25icXk0MnQ1',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1FyigCYRW5/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: '#',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/ali8642',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Javascript: '), 'Strong expertise in implementing complex, declarative client-side logic and managing high-performance asynchronous state operations.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'React.JS: '), 'Advanced capability in building modular, reusable component systems and interactive, real-time user interfaces.'),

                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Next.js: '), 'Specialized in developing robust full-stack applications, optimized Serverless APIs, dynamic routing logic, and high-performance server-side data processing structures.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Python: '), 'Specialized in developing robust backend micro-frameworks, customized regex structures, and automated data processing logic.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),


                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Federa Urdu University Of Arts & Tecnology (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'Aisha Bawany Government College (2019 - 2021)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Higher secondry School (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'Working as a Quality Assurance (QA) Engineer at Apex Code, specializing in automated testing and scalable web performance validation.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Software Tester + Frontend Developer: '), 'Apex Code (20-June-2025 - Present)'
                            ),
                        )
                    ),
                ),


            )
        );
    }
    else if (currentPage === 'alamdar-portfolio') {

        const portfolioInputStyle = {
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(20, 20, 30, 0.5))',
            padding: '35px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: '1.8',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            width: '100%',
            boxSizing: 'border-box'
        };

        const projectCardStyle = {
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '20px',
            transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        };

        mainElement = React.createElement('main', {
            style: { padding: '40px 20px', minHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }
        },
            // Back to Team Button with Glow Interaction
            React.createElement('button', {
                className: 'card-btn',
                onClick: toPortfolio,
                onMouseEnter: (e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.transform = 'translateX(-3px)';
                },
                onMouseLeave: (e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                },
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }
            }, '← Back to Team Portfolios'),

            // Main Profile Window
            React.createElement('div', {
                style: { width: '100%', maxWidth: '950px', display: 'flex', flexDirection: 'column', gap: '35px' }
            },
                // Header Intro Section
                React.createElement('div', {
                    style: {
                        ...portfolioInputStyle,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(255, 0, 128, 0.05))',
                        border: '1px solid rgba(0, 242, 254, 0.15)',
                        padding: '30px 10px',           // thoda padding badhaya
                        width: '100%',
                        maxWidth: '100%',
                        margin: '0 auto',
                        boxSizing: 'border-box',
                        overflow: 'hidden'
                    }
                },

                    // Image
                    React.createElement('img', {
                        src: 'alibhai.jpeg',
                        alt: 'Alamdar Ahmed khan',
                        style: {
                            width: 'clamp(80px, 18vw, 120px)',
                            height: 'clamp(80px, 18vw, 120px)',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '15px',
                            border: '3px solid #00f2fe',
                            boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)'
                        }
                    }),

                    // Name - Yeh wala main fix hai
                    React.createElement('h2', {
                        style: {
                            fontSize: 'clamp(8px, 2.3vw, 1.6rem)',
                            fontWeight: '800',
                            margin: '0 0 10px 0',
                            letterSpacing: '-0.3px',
                            whiteSpace: 'nowrap',
                            wordBreak: 'keep-all',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: 'block',
                            width: '100%',
                        }
                    }, 'Engr. Alamdar Ahmed Khan'),

                    // Title
                    React.createElement('p', {
                        style: {
                            color: '#00f2fe',
                            fontWeight: '700',
                            fontSize: 'clamp(12px, 3.5vw, 1.1rem)',
                            letterSpacing: '0',
                            margin: '0 0 15px 0'
                        }
                    }, 'Lead Software Engineer & Full-Stack Developer'),

                    // Description
                    React.createElement('p', {
                        style: {
                            maxWidth: '650px',
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: 'clamp(12px, 3.2vw, 1rem)',
                            lineHeight: '1.5',
                            padding: '0 8px'
                        }
                    }, 'Specializing in dynamic web scaling, automated API architecture, and enterprise cloud deployments. Passionate about building intelligent core logic structures that optimize processing speeds and modern web utility.')
                ),

                // Two Column Breakdown: Core Experience & Technical Expertise
                React.createElement('div', { style: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '30px', width: '100%' } },
                    // Left Column: Core Expertise
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Technical Matrix'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Backend Architecture: '), 'Robust logic management using modular micro-frameworks linked with dynamic runtime clusters.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Frontend Engineering: '), 'Declarative UI rendering pipelines built with modular frameworks for absolute rendering smoothness.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Database & Cloud Mastery: '), 'Intricate structure management on distributed clouds (Render, Vercel) alongside live database setups (MongoDB Atlas).'),
                            React.createElement('li', { style: { marginBottom: '0px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Growth & Monetization: '), 'Optimizing platform tracking systems using precision script structures and search ranking metrics.')
                        ),

                    ), // <--- Yeh comma Left aur Right column ko alag karta hai
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', letterSpacing: '1px' } }, 'Social Profiles'),
                        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' } },

                            // Instagram Link
                            React.createElement('a', {
                                href: 'https://www.instagram.com/paras_in_10?igsh=Nm03bXFueW4zbjZk',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#f77737' } }, '📸 Instagram: '), 'Follow on Instagram'
                            ),

                            // Facebook Link
                            React.createElement('a', {
                                href: 'https://www.facebook.com/share/1EPaLZESDy/',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#1877f2' } }, '🔵 Facebook: '), 'Connect on Facebook'
                            ),

                            // Threads Link
                            React.createElement('a', {
                                href: 'https://www.threads.com/@paras_in_10',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.3)' } }, '🧵 Threads: '), 'View Threads Profile'
                            ),

                            // LinkedIn Link
                            React.createElement('a', {
                                href: 'https://www.linkedin.com/in/paras-bruce-062610343?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { display: 'block', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)', textDecoration: 'none', color: '#fff', fontSize: '1.05rem', cursor: 'pointer' }
                            },
                                React.createElement('strong', { style: { color: '#0077b5' } }, '💼 LinkedIn: '), 'Let\'s Network on LinkedIn'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Skills'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'HTML: '), 'Proficient in architecting clean, semantic, and SEO-friendly web structures to ensure absolute cross-browser accessibility.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'CSS: '), 'Experienced in crafting highly responsive, pixel-perfect interfaces using modern design principles, layouts, and smooth transition animations.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Javascript: '), 'Strong expertise in implementing complex, declarative client-side logic and managing high-performance asynchronous state operations.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'React.JS: '), 'Advanced capability in building modular, reusable component systems and interactive, real-time user interfaces.'),
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Python: '), 'Specialized in developing robust backend micro-frameworks, customized regex structures, and automated data processing logic.'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Microsoft Office: '), 'Competent in managing professional documentation, advanced data sorting, and structuring clean business operational reports.'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, '🎓 Academic Journey'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Masters: '), 'Ilma University (2026 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Graduation: '), 'Ilma University (2022 - 2026)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Intermediate: '), 'Ziauddin Board (2020 - 2022)'
                            ),
                            React.createElement('li', { style: { marginBottom: '0px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Matric : '), 'Mathematics City Grammar School (2018 - 2019)'
                            )
                        )
                    ),
                    // Right Column: Education & Agency Details
                    React.createElement('div', { style: { ...portfolioInputStyle, flex: '1 1 400px' } },
                        React.createElement('h3', { style: { color: '#ff0080', fontSize: '1.4rem', marginTop: '0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' } }, 'Companies Which I Work For'),
                        React.createElement('ul', { style: { paddingLeft: '20px', margin: '15px 0 0 0', listStyleType: 'square' } },
                            React.createElement('li', { style: { marginBottom: '12px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Apex Code: '), 'As the Founder and CEO of Apex Code, I drive the companys strategic vision while actively architecting core platforms as a Full Stack Developer'),
                            React.createElement('li', { style: { marginBottom: '20px' } }, React.createElement('strong', { style: { color: '#fff' } }, 'Codex Venture: '), 'Previously worked as a Full Stack Developer at Codex Venture, handling end-to-end web development and engineering scalable digital solutions. .'),

                            // Custom Sub-heading for Academic Timeline
                            React.createElement('li', { style: { listStyleType: 'none', marginLeft: '-20px', marginBottom: '12px', color: '#ff0080', fontWeight: '700', fontSize: '1.1rem' } }, 'Experience'),

                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Apex Code (30-April-2025 - Present)'
                            ),
                            React.createElement('li', { style: { marginBottom: '10px', fontSize: '0.95rem' } },
                                React.createElement('strong', { style: { color: '#fff' } }, 'Full-Stack Developer: '), 'Codex Venture (01-Feb-2024 - 05-March-2025)'
                            ),
                        )
                    ),
                ),

                // Exclusive Interactive Projects Hub (Option requested)
                // Project Node 2: GlyphHuman - AI Text Humanizer & Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(255, 0, 128, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }

                },

                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"GlyphHuman" – AI Text Humanizer & Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(255, 0, 128, 0.1)', color: '#ff0080', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Active Service')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Core Purpose: '), 'A web-based application designed to convert robotic, AI-generated text into a natural, human-like writing style and analyze text to calculate AI probability scores.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Detector Engine: '), 'Uses a customized rule-based algorithm in Python to check keyword density (tracking words like delve, moreover, tapestry), vocabulary richness, and sentence length patterns to output an AI vs. Human percentage.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'The Humanizer Engine: '), 'Utilizes pure Python and regex logic instead of a heavy AI model. It works by randomly replacing robotic phrases with casual human synonyms and altering long sentence structures to mimic natural human writing flow ("burstiness").'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Frontend Features: '), 'A multi-view React interface featuring real-time word/character counters, side-by-side input and output fields, instant clipboard copying, and an integrated contact form powered by Formspree.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#ff0080' } }, 'Privacy & Protection: '), 'Relies on a strict zero-persistence privacy policy, meaning user text data is processed instantly through the Flask backend API and never stored or logged.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask API / React.js / Python / Regex'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://glyphhuman.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#ff0080',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #ff0080',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#ff0080'; e.target.style.borderBottomColor = '#ff0080'; }
                        }, '🔗 glyphhuman.resumepro.it.com')
                    )
                ),
                // Project Node 1: Lets Detect - Fake News Detector Portal
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(0, 242, 254, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, '"Lets Detect" – Fake News Detector Portal'),
                        React.createElement('span', { style: { background: 'rgba(0, 242, 254, 0.1)', color: '#00f2fe', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Live System')
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Core Purpose: '), 'An AI-powered portal designed to identify fake news, rumors, and misinformation, specifically optimized for English and Urdu contexts.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'The AI Engine: '), 'Utilizes an 8-Layer Hybrid AI Engine that scans text to calculate a fake news score based on clickbait, conspiracies, emotional triggers, and pseudoscience.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Source Verification: '), 'The system automatically checks news links against trusted domains (like Dawn, Geo, BBC) and flags known unreliable sources.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Image Scanning (OCR): '), 'Integrates Tesseract.js to extract and verify text directly from uploaded screenshots or news images.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#00f2fe' } }, 'Security & Privacy: '), 'Features a secure OTP email login and a strict zero-persistence privacy policy that discards user data immediately after scanning.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: Flask (Backend) / React.js (Frontend) / MongoDB'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://letsdetect.resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#00f2fe',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #00f2fe',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#00f2fe'; e.target.style.borderBottomColor = '#00f2fe'; }
                        }, '🔗 letsdetect.resumepro.it.com')
                    )
                ),
                // Project Node 3: Resume Pro – All-in-One Productivity Suite
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(168, 85, 247, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, 'Resume Pro – All-in-One Productivity Suite'),
                        React.createElement('span', { style: { background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Core Platform')
                    ),

                    // Core Advantage Highlight
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', margin: '0 0 15px 0', fontStyle: 'italic', borderLeft: '3px solid #a855f7', paddingLeft: '12px' } },
                        'An all-in-one, browser-based productivity suite designed for job seekers, creators, and professionals. Runs 100% locally in the browser—no data is ever sent to a server, ensuring absolute speed and complete user privacy.'
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Interactive Resume Builder: '), 'A split-screen interface featuring live side-by-side rendering, multi-template switching (Modern, Classic, Minimalist), an integrated education tracker, and seamless ATS-friendly PDF exports.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'LinkedIn Banner Studio: '), 'A built-in graphic canvas built to structure high-definition professional banners using dynamic background gradients and customizable geometric layouts.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, '4K Logo Designer: '), 'A rapid branding utility featuring multi-layout adjustments (stacked, horizontal, icon-only) exporting ultra-sharp 4K graphic files with absolute alpha transparency.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Word-to-PDF Converter: '), 'A high-speed drag-and-drop file processing pipeline that instantly converts complex Microsoft Word (.docx) formats into clean, structured PDFs entirely client-side.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Rich Text Document Editor: '), 'An embedded micro-word processor providing direct inline styling, formatting blocks, and instant raw downloads into standard .docx formats.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#a855f7' } }, 'Zip & Unzip Utilities: '), 'A browser-based archive layer allowing instant granular extraction of individual compressed assets or compilation of multiple data layers into a zipped bundle.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: React.js / Client-Side Web APIs / HTML5 Canvas / JSZip'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://resumepro.it.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#a855f7',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #a855f7',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#a855f7'; e.target.style.borderBottomColor = '#a855f7'; }
                        }, '🔗 resumepro.it.com')
                    )
                ),
                // Project Node 4: Quickkit – Gamified Assessment & Trivia Platform
                React.createElement('div', {
                    style: projectCardStyle,
                    onMouseEnter: (e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.border = '1px solid rgba(16, 185, 129, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    },
                    onMouseLeave: (e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }
                },
                    // Title Row
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' } },
                        React.createElement('h4', { style: { color: '#fff', fontSize: '1.35rem', margin: '0', fontWeight: '700' } }, 'Quickkit – Gamified Assessment & Trivia Platform'),
                        React.createElement('span', { style: { background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' } }, 'Gamified System')
                    ),

                    // Core Purpose
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', margin: '0 0 15px 0' } },
                        'A Gamified Multi-Category Assessment & Trivia Platform designed to test users across a vast range of academic, professional, and pop-culture subjects.'
                    ),

                    // Detailed Breakdown Info Hub
                    React.createElement('div', { style: { color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' } },
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, '14 Diverse Quiz Categories: '), 'Offers specialized assessments in fields like Web Development (Coder Quiz), Teaching Pedagogy, English Grammar, Mathematics, Sciences (Physics, Chemistry, Biology), Commerce, Pre-Engineering, Psychology, General Knowledge, and Entertainment.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Progressive Difficulty Matrix: '), 'Every topic features a 3-tier round system mapping from Basic/Easy, Intermediate/Medium, to Advanced/Hard.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Strict Gatekeeping Mechanic: '), 'To keep things challenging, users must score at least 8 out of 10 in their current round to unlock the consecutive higher-difficulty level.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Performance Auditing: '), 'Features an automated Efficiency Report at the end of the assessment, calculating overall accuracy percentages and providing broken-down performance metrics for each level.'
                        ),
                        React.createElement('p', { style: { margin: '0' } },
                            React.createElement('strong', { style: { color: '#10b981' } }, 'Modern UI Architecture: '), 'Built with a glassmorphism theme (glass-calc-card), featuring real-time responsive progress bars and seamless state navigation.'
                        )
                    ),

                    // Footer Container: Tech Stack & Live Link
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' } },
                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' } }, 'Tech Stack: React.js / Responsive UI State Architecture / CSS Glassmorphism'),

                        // Interactive Link Button
                        React.createElement('a', {
                            href: 'https://quickkit.resumepro.com',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            style: {
                                color: '#10b981',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                borderBottom: '1px dashed #10b981',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            },
                            onMouseEnter: (e) => { e.target.style.color = '#fff'; e.target.style.borderBottomColor = '#fff'; },
                            onMouseLeave: (e) => { e.target.style.color = '#10b981'; e.target.style.borderBottomColor = '#10b981'; }
                        }, '🔗 quickkit.resumepro.com')
                    )
                ),

            )
        );
    }
    else if (currentPage === 'thank-you') {

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: {
                minHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '20px'
            }
        },
            React.createElement('div', {
                style: {
                    fontSize: '4rem',
                    marginBottom: '20px',
                    textShadow: '0 0 20px rgba(0, 242, 254, 0.5)'
                }
            }, '🎉'),
            React.createElement('h2', {
                className: 'services-heading',
                style: { color: '#00f2fe', fontSize: '2.5rem', marginBottom: '15px' }
            }, 'Thank You!'),
            React.createElement('p', {
                className: 'services-sub-text',
                style: { fontSize: '1.2rem', maxWidth: '500px', margin: '0 auto 30px' }
            }, 'Your order request has been successfully sent. Our team will contact you on WhatsApp or Email shortly.'),

        );

    } else if (currentPage === 'admin-login') {

        // Dark Glassmorphism Input Styling
        const adminInputStyle = {
            width: '100%',
            padding: '14px 18px',
            margin: '12px 0',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box',
            backdropFilter: 'blur(5px)',
            transition: 'all 0.3s ease'
        };

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }
        },
            // Premium Glassmorphism Card
            React.createElement('div', {
                style: {
                    width: '100%',
                    maxWidth: '420px',
                    background: 'rgba(20, 20, 30, 0.75)',
                    padding: '40px 30px',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(20px)',
                    boxSizing: 'border-box',
                    textAlign: 'center'
                }
            },
                // Admin Icon & Title
                React.createElement('div', { style: { fontSize: '3.5rem', marginBottom: '10px', textShadow: '0 0 20px rgba(0, 242, 254, 0.3)' } }, '🔐'),
                React.createElement('h2', {
                    style: {
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: '2rem',
                        marginBottom: '8px',
                        fontWeight: '700'
                    }
                }, 'Admin Portal'),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '25px' } }, 'Authorized Personnel Only'),

                // Form Elements
                // Form Elements (Replace this part in your admin-login block)
                React.createElement('form', { onSubmit: handleAdminLogin },
                    React.createElement('input', { type: 'text', name: 'email', placeholder: '👤 Username / Email', required: true, style: adminInputStyle }),
                    React.createElement('input', { type: 'password', name: 'password', placeholder: '🔑 Password', required: true, style: adminInputStyle }),

                    React.createElement('button', {
                        type: 'submit',
                        className: 'card-btn',
                        style: { width: '100%', marginTop: '20px', padding: '12px', fontSize: '16px', fontWeight: '600', background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 128, 0.3)' }
                    }, 'Secure Login 🚀')
                ),

                // Back Button to Home
                // Ultra Premium Animated "Cancel & Go Back" Button
                React.createElement('button', {
                    onClick: toHome,
                    className: 'card-btn',
                    // HOVER ANIMATIONS LOGIC (Inline States Transitions):
                    onMouseEnter: (e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.border = '1px solid rgba(0, 242, 254, 0.6)'; // Neon Cyan Border Active
                        e.target.style.color = '#00f2fe'; // Text turns Neon Cyan
                        e.target.style.boxShadow = '0 0 25px rgba(0, 242, 254, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)'; // Outside Glow Effect
                        e.target.style.transform = 'translateY(-2px) scale(1.01)'; // Smooth Lift Micro-interaction
                    },
                    onMouseLeave: (e) => {
                        e.target.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01))';
                        e.target.style.border = '1px solid rgba(255, 255, 255, 0.15)';
                        e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                        e.target.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
                        e.target.style.transform = 'translateY(0) scale(1)'; // Return to original position
                    },
                    style: {
                        width: '100%',
                        marginTop: '15px',
                        padding: '14px',
                        fontSize: '15px',
                        fontWeight: '600',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01))',
                        color: 'rgba(255, 255, 255, 0.8)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        boxSizing: 'border-box',
                        letterSpacing: '0.5px',
                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                        // Is liquid easing transition se upar wale saare properties smooth chalenge:
                        transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
                    }
                }, '← Cancel & Go Back')
            )
        );
    } else if (currentPage === 'admin-panel') {
        // ADMIN PANEL UI
        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }
        },
            React.createElement('div', { style: { fontSize: '4rem', marginBottom: '10px' } }, '👑'),
            React.createElement('h2', {
                style: { background: 'linear-gradient(45deg, #00f2fe, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '2.5rem' }
            }, 'Welcome to Admin Dashboard'),
            React.createElement('p', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem', marginTop: '10px' } }, 'Aap yahan se website ka data manage kar sakte hain.')
        );

    } else if (currentPage === 'update-password') { //

        // 🔒 FIX: Input style ko yahan locally define kiya taake white screen crash na ho
        const passwordInputStyle = {
            width: '100%',
            padding: '14px 18px',
            margin: '0 0 20px 0',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            fontSize: '0.95rem',
            outline: 'none',
            boxSizing: 'border-box',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            textAlign: 'center'
        };

        mainElement = React.createElement('main', { className: 'services-page', style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' } }, //
            React.createElement('form', { onSubmit: handlePasswordUpdate, style: { width: '100%', maxWidth: '420px', background: 'rgba(20, 20, 30, 0.65)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(15px)', boxSizing: 'border-box', textAlign: 'center' } }, //

                // 👑 PREMIUM BORDERED CAPSULE HEADING
                React.createElement('div', {
                    style: {
                        display: 'table',
                        margin: '0 auto 16px',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                        backdropFilter: 'blur(15px)',
                        WebkitBackdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '20px',
                        padding: '10px 24px',
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)'
                    }
                },
                    React.createElement('h2', {
                        style: {
                            fontSize: '1.65rem',
                            fontWeight: '800',
                            letterSpacing: '1px',
                            margin: '0',
                            background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            WebkitTextStroke: '1px rgba(255, 255, 255, 0.06)',
                            filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                        }
                    }, 'Update Password 🔑')
                ),

                // 📝 RELATED SUB-TEXT DETAIL
                React.createElement('p', {
                    style: {
                        color: 'rgba(255, 255, 255, 0.55)',
                        fontSize: '0.88rem',
                        lineHeight: '1.5',
                        marginBottom: '24px',
                        padding: '0 12px',
                        fontWeight: '400'
                    }
                }, 'Secure your administrator dashboard by configuring a strong custom master password below to prevent unauthorized access.'),

                // 🔑 INPUT FIELD (Ab yeh bilkul safe hai)
                React.createElement('input', { type: 'text', name: 'newPassword', placeholder: '🔑 Enter New Password', required: true, style: passwordInputStyle }), //

                // ✨ PREMIUM ACTION BUTTONS
                React.createElement('button', { type: 'submit', className: 'card-btn', style: { width: '100%', marginTop: '10px', padding: '12px', background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '600', cursor: 'pointer' } }, 'Save Password ✨'), //
                React.createElement('button', { type: 'button', onClick: toAdminPanel, className: 'card-btn', style: { width: '100%', marginTop: '15px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '10px', padding: '10px', cursor: 'pointer' } }, 'Cancel') //
            )
        );
    } else if (currentPage === 'employee-list') {
        const empInputStyle = {
            width: '100%', padding: '12px 18px', margin: '0 0 15px 0', borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box',
            transition: 'border-color 0.3s ease'
        };

        const sortedAndFilteredEmployees = employees
            .filter(emp =>
                emp.name.toLowerCase().includes(employeeSearchQuery.toLowerCase()) ||
                emp.position.toLowerCase().includes(employeeSearchQuery.toLowerCase())
            )
            .sort((a, b) => {
                const serialA = a.serial_no || '';
                const serialB = b.serial_no || '';
                return serialA.localeCompare(serialB, undefined, { numeric: true, sensitivity: 'base' });
            });

        mainElement = React.createElement('main', { className: 'services-page', style: { padding: 'clamp(20px, 5vw, 40px) 15px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' } },
            React.createElement('button', { className: 'card-btn', style: { marginBottom: '20px', borderColor: 'rgba(255,255,255,0.3)', padding: '10px 20px', borderRadius: '8px' }, onClick: toAdminPanel }, '← Back to Admin Dashboard'),

            React.createElement('h2', { style: { color: '#00e28c', fontSize: 'clamp(1.5rem, 5vw, 2.2rem)', marginBottom: '30px', textAlign: 'center', textShadow: '0 2px 10px rgba(0,226,140,0.2)' } }, 'Employee Management 👥'),

            // 1. ADD / EDIT EMPLOYEE FORM
            React.createElement('form', {
                key: employeeToEdit ? `edit-${employeeToEdit.id}` : 'new-emp',
                onSubmit: handleEmployeeSubmit,
                style: { width: '100%', maxWidth: '700px', background: 'rgba(20, 20, 30, 0.85)', padding: 'clamp(20px, 5vw, 40px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '50px', boxShadow: '0 15px 35px rgba(0,0,0,0.2)' }
            },
                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', gap: '10px' } },
                    React.createElement('h3', { style: { color: '#fff', margin: 0, fontSize: '1.4rem' } }, employeeToEdit ? 'Edit Employee ✏️' : 'Add New Employee ➕'),
                    employeeToEdit && React.createElement('button', {
                        type: 'button',
                        onClick: () => setEmployeeToEdit(null),
                        style: { background: 'rgba(255, 51, 102, 0.1)', border: '1px solid rgba(255, 51, 102, 0.4)', color: '#ff3366', cursor: 'pointer', fontWeight: 'bold', padding: '6px 12px', borderRadius: '6px' }
                    }, 'Cancel Edit ✖')
                ),

                // Responsive Form Rows (flexWrap & flexBasis added)
                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '15px' } },
                    React.createElement('input', { type: 'text', name: 'serial_no', placeholder: 'Serial No (e.g. EMP-001)', defaultValue: employeeToEdit ? employeeToEdit.serial_no : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } }),
                    React.createElement('input', { type: 'text', name: 'cnic', placeholder: 'CNIC Number', defaultValue: employeeToEdit ? employeeToEdit.cnic : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } })
                ),

                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '15px' } },
                    React.createElement('input', { type: 'text', name: 'name', placeholder: 'Name', defaultValue: employeeToEdit ? employeeToEdit.name : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } }),
                    React.createElement('input', { type: 'text', name: 'father_name', placeholder: "Father's Name", defaultValue: employeeToEdit ? employeeToEdit.father_name : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } })
                ),

                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '15px' } },
                    React.createElement('input', { type: 'text', name: 'position', placeholder: 'Position', defaultValue: employeeToEdit ? employeeToEdit.position : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } }),
                    React.createElement('input', { type: 'text', name: 'contact', placeholder: 'Contact Number', defaultValue: employeeToEdit ? employeeToEdit.contact : '', required: true, style: { ...empInputStyle, flex: '1 1 250px' } })
                ),

                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'flex-start' } },
                    React.createElement('div', { style: { flex: '1 1 250px' } },
                        React.createElement('label', { style: { color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' } }, 'Date of Join:'),
                        React.createElement('input', { type: 'date', name: 'date_of_join', defaultValue: employeeToEdit ? employeeToEdit.date_of_join : '', required: true, style: { ...empInputStyle, color: '#fff', marginBottom: 0 } })
                    ),
                    React.createElement('div', { style: { flex: '1 1 250px' } },
                        React.createElement('label', { style: { color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' } }, 'Date of Resign:'),
                        React.createElement('input', { type: 'text', name: 'date_of_resign', placeholder: 'Present or YYYY-MM-DD', defaultValue: employeeToEdit ? employeeToEdit.date_of_resign : 'Present', required: true, style: { ...empInputStyle, marginBottom: 0 } })
                    )
                ),

                React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center', marginTop: '15px' } },
                    React.createElement('input', { type: 'email', name: 'email', placeholder: 'Email Address', defaultValue: employeeToEdit ? employeeToEdit.email : '', required: true, style: { ...empInputStyle, flex: '1 1 250px', margin: 0 } }),
                    React.createElement('select', { name: 'status', defaultValue: employeeToEdit ? employeeToEdit.status : 'Active', style: { ...empInputStyle, flex: '1 1 250px', margin: 0, background: '#1a1a26', color: '#fff' } },
                        React.createElement('option', { value: 'Active' }, 'Active'),
                        React.createElement('option', { value: 'Resigned' }, 'Resigned')
                    )
                ),

                React.createElement('div', { style: { marginTop: '15px' } }),
                React.createElement('textarea', { name: 'address', placeholder: 'Home Address', defaultValue: employeeToEdit ? employeeToEdit.address : '', required: true, rows: 2, style: { ...empInputStyle, resize: 'none' } }),

                React.createElement('button', {
                    type: 'submit', className: 'card-btn',
                    style: { width: '100%', background: 'linear-gradient(90deg, #00e28c, #00f2fe)', color: '#000', fontSize: '1.1rem', fontWeight: 'bold', border: 'none', padding: '16px', borderRadius: '12px', marginTop: '10px', boxShadow: '0 4px 15px rgba(0, 226, 140, 0.3)', cursor: 'pointer' }
                }, employeeToEdit ? 'Update Employee ✔️' : 'Save Employee 💾')
            ),

            // 2. SEARCH & LIST EMPLOYEES
            React.createElement('div', { style: { width: '100%', maxWidth: '700px' } },
                React.createElement('h3', { style: { color: '#fff', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', fontSize: '1.5rem' } }, 'Staff Directory'),

                React.createElement('input', {
                    type: 'text',
                    placeholder: '🔍 Search by Name or Position...',
                    value: employeeSearchQuery,
                    onChange: (e) => setEmployeeSearchQuery(e.target.value),
                    style: { ...empInputStyle, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(0, 226, 140, 0.5)', marginBottom: '30px', padding: '15px 20px', borderRadius: '30px' }
                }),

                React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px' } },
                    sortedAndFilteredEmployees.length === 0 ?
                        React.createElement('div', { style: { textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '15px' } },
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem' } }, 'No employees found.')
                        ) :
                        sortedAndFilteredEmployees.map(emp => React.createElement('div', {
                            key: emp.id,
                            style: {
                                background: 'linear-gradient(145deg, rgba(30, 30, 45, 0.7), rgba(20, 20, 30, 0.9))',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderLeft: `5px solid ${emp.status === 'Resigned' ? '#ff3366' : '#00e28c'}`,
                                borderRadius: '16px',
                                padding: 'clamp(15px, 4vw, 25px)',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                            }
                        },
                            // Top Header of Card (flexWrap added for mobile)
                            React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '15px', marginBottom: '15px', gap: '10px' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '5px' } },
                                        React.createElement('span', { style: { background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' } }, emp.serial_no || 'N/A'),
                                        React.createElement('h4', { style: { color: '#00e28c', margin: 0, fontSize: '1.3rem' } }, emp.name)
                                    ),
                                    React.createElement('p', { style: { margin: '0', color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' } }, emp.position)
                                ),
                                React.createElement('div', { style: { display: 'flex', gap: '10px' } },
                                    React.createElement('button', {
                                        onClick: () => editEmployee(emp),
                                        style: { padding: '8px 12px', fontSize: '0.85rem', fontWeight: '600', color: '#00f2fe', background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.35)', borderRadius: '8px', cursor: 'pointer' }
                                    }, 'Edit ✏️'),
                                    React.createElement('button', {
                                        onClick: () => handleEmployeeDelete(emp.id),
                                        style: { padding: '8px 12px', fontSize: '0.85rem', fontWeight: '600', color: '#ff3366', background: 'rgba(255, 51, 102, 0.1)', border: '1px solid rgba(255, 51, 102, 0.35)', borderRadius: '8px', cursor: 'pointer' }
                                    }, 'Del 🗑️')
                                )
                            ),

                            // Details Section inside Card (Switched to auto-fit grid)
                            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' } },
                                React.createElement('div', { style: { wordBreak: 'break-all' } }, React.createElement('strong', { style: { color: '#00f2fe' } }, 'CNIC: '), emp.cnic || 'N/A'),
                                React.createElement('div', null, React.createElement('strong', { style: { color: '#ff0080' } }, 'Father: '), emp.father_name),
                                React.createElement('div', null, React.createElement('strong', { style: { color: '#00f2fe' } }, 'Joined: '), emp.date_of_join || 'N/A'),
                                React.createElement('div', null, React.createElement('strong', { style: { color: '#ff3366' } }, 'Resigned: '), emp.date_of_resign || 'Present'),
                                React.createElement('div', null, React.createElement('strong', { style: { color: '#ff0080' } }, 'Phone: '), emp.contact),
                                React.createElement('div', { style: { wordBreak: 'break-all' } }, React.createElement('strong', { style: { color: '#ff0080' } }, 'Email: '), emp.email)
                            ),

                            // Address and Status Row (flexWrap added)
                            React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '15px', marginTop: '15px', paddingTop: '12px', borderTop: '1px dashed rgba(255,255,255,0.05)' } },
                                React.createElement('div', { style: { flex: '1 1 200px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' } },
                                    React.createElement('strong', { style: { color: '#ff0080' } }, 'Address: '), emp.address || 'N/A'
                                ),
                                React.createElement('span', {
                                    style: {
                                        padding: '5px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold',
                                        background: emp.status === 'Resigned' ? 'rgba(255,51,102,0.15)' : 'rgba(0,226,140,0.15)',
                                        color: emp.status === 'Resigned' ? '#ff3366' : '#00e28c',
                                        border: `1px solid ${emp.status === 'Resigned' ? 'rgba(255,51,102,0.3)' : 'rgba(0,226,140,0.3)'}`
                                    }
                                }, emp.status === 'Resigned' ? 'Status: Resigned' : 'Status: Active')
                            )
                        ))
                )
            )
        );
    } else if (currentPage === 'upload-page') {
        mainElement = React.createElement('main', {
            className: 'main-content',
            style: {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '40px 20px',
                width: '100%'
            }
        },
            // 1️⃣ 👑 ULTRA-PREMIUM BORDERED HEADING BADGE (Exact Screenshot Style)
            React.createElement('div', {
                style: {
                    display: 'table',               // Heading jitna hi size shrink karega
                    margin: '0 auto 35px',          // Screen ke center mein alignment aur bottom gap
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))', // Mild glass background
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',

                    // 🎆 OUTSIDE SLEEK BORDER (Jo aapne screenshot mein point out kiya)
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',           // Premium smooth rounded corners
                    padding: '12px 32px',           // Text ke aas paas clean breathing space
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)' // Subtle internal reflection
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '2.3rem',         // Clean and balanced size
                        fontWeight: '800',          // Extra bold cinematic weight
                        letterSpacing: '1.5px',
                        textAlign: 'center',
                        margin: '0',                // Extra default margins remove karne ke liye
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',

                        // Dynamic Gradient Fill
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',

                        // ⚡ TEXT SHARP BORDER (Text Outline Effect)
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',

                        // Neon Aura Glow
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Uploads & Management 📁')
            ),

            // 2️⃣ RELATED DESCRIPTION LINE
            React.createElement('p', {
                style: {
                    color: 'rgba(255, 255, 255, 0.65)',
                    fontSize: '0.95rem',
                    textAlign: 'center',
                    marginBottom: '40px',
                    maxWidth: '500px',
                    lineHeight: '1.6',
                    letterSpacing: '0.3px'
                }
            }, 'Apex Code Admin Portal ka exclusive cloud upload center. Yahan se aap website ke liye nayi jobs, assets aur digital marketplace resources secure tareeqay se manage kar sakte hain.'),

            // CARDS WRAPPER CONTAINER
            React.createElement('div', {
                style: {
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '30px',
                    width: '100%',
                    maxWidth: '900px',
                    marginBottom: '50px'
                }
            },
                // CARD 1: JOBS UPLOAD
                React.createElement('div', {
                    className: 'card',
                    style: {
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.02))',
                        backdropFilter: 'blur(25px)',
                        WebkitBackdropFilter: 'blur(25px)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '32px',
                        padding: '50px 35px',
                        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.25)',
                        textAlign: 'center',
                        maxWidth: '380px',
                        width: '100%',
                        position: 'relative',
                        overflow: 'hidden'
                    }
                },
                    React.createElement('div', {
                        style: {
                            width: '75px',
                            height: '75px',
                            borderRadius: '24px',
                            background: 'linear-gradient(135deg, rgba(255, 0, 128, 0.35), rgba(0, 242, 254, 0.25))',
                            border: '1px solid rgba(255, 255, 255, 0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 28px',
                            fontSize: '2.2rem',
                            boxShadow: '0 12px 30px rgba(255, 0, 128, 0.45)'
                        }
                    }, '💼'),
                    React.createElement('h3', { className: 'card-title', style: { color: '#fff', fontSize: '1.5rem', fontWeight: '700', marginBottom: '14px', background: 'linear-gradient(180deg, #ffffff 30%, #b3b3b3 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } }, 'Jobs Upload'),
                    React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '38px' } }, 'Portal par nayi jobs open karne, management automation setup karne aur recruitment wizard shuru karne ke liye niche click karein.'),
                    React.createElement('button', { className: 'card-btn', style: { width: '100%', padding: '15px', borderRadius: '18px', background: 'linear-gradient(90deg, #ff0080, #00f2fe)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: '700', boxShadow: '0 0 25px rgba(255, 0, 128, 0.55)', cursor: 'pointer' }, onClick: toJobUploadForm }, 'Get Started 🚀')
                ),

                // CARD 2: WEBSITE FOR SALE
                React.createElement('div', {
                    className: 'card',
                    style: {
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.02))',
                        backdropFilter: 'blur(25px)',
                        WebkitBackdropFilter: 'blur(25px)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '32px',
                        padding: '50px 35px',
                        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.25)',
                        textAlign: 'center',
                        maxWidth: '380px',
                        width: '100%',
                        position: 'relative',
                        overflow: 'hidden'
                    }
                },
                    React.createElement('div', { style: { position: 'absolute', top: '-10%', right: '-10%', width: '120px', height: '120px', background: 'rgba(0, 242, 254, 0.12)', filter: 'blur(30px)', borderRadius: '50%', pointerEvents: 'none' } }),
                    React.createElement('div', { style: { width: '75px', height: '75px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.35), rgba(0, 224, 140, 0.25))', border: '1px solid rgba(255, 255, 255, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', fontSize: '2.2rem', boxShadow: '0 12px 30px rgba(0, 242, 254, 0.45)' } }, '🌐'),
                    React.createElement('h3', { className: 'card-title', style: { color: '#fff', fontSize: '1.5rem', fontWeight: '700', marginBottom: '14px', background: 'linear-gradient(180deg, #ffffff 30%, #b3b3b3 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } }, 'Website For Sale'),

                    React.createElement('p', { style: { color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '38px' } }, 'Naye web templates, premium domains, aur ready-made code projects ko sale par lagane aur unki live listings manage karne ke liye shuru karein.'),
                    React.createElement('button', { className: 'card-btn', style: { width: '100%', padding: '15px', borderRadius: '18px', background: 'linear-gradient(90deg, #00f2fe, #00e08c)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: '700', boxShadow: '0 0 25px rgba(0, 242, 254, 0.55)', cursor: 'pointer' }, onClick: toWebsiteUploadForm }, 'Manage Sales 💰')
                )
            ),
            React.createElement('div', {
                className: 'admin-card deals-banner-card',
                onClick: () => {
                    setBannerToEdit(null);
                    setCurrentPage('banner-upload-page');
                },
                style: {
                    background: 'linear-gradient(135deg, rgba(26, 26, 36, 0.95) 0%, rgba(10, 10, 15, 0.98) 100%)',
                    padding: '28px',
                    borderRadius: '20px',
                    border: '1px solid rgba(0, 242, 254, 0.25)',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 0 1px rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px'
                },
                onMouseEnter: (e) => {
                    e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                    e.currentTarget.style.borderColor = '#00f2fe';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 242, 254, 0.25), inset 0 0 15px rgba(0, 242, 254, 0.1)';
                },
                onMouseLeave: (e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.borderColor = 'rgba(0, 242, 254, 0.25)';
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 0 1px rgba(255, 255, 255, 0.05)';
                }
            }, [
                // 1. Left Side Icon Badge (Glowing Circle)
                React.createElement('div', {
                    key: 'icon-badge',
                    style: {
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.2) 0%, rgba(79, 172, 254, 0.05) 100%)',
                        border: '1px solid rgba(0, 242, 254, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        flexShrink: 0
                    }
                }, '🎯'),

                // 2. Middle Text Area (Title + Subtitle)
                React.createElement('div', { key: 'content', style: { flexGrow: 1 } }, [
                    React.createElement('h3', {
                        key: 'h3',
                        style: {
                            color: '#ffffff',
                            fontSize: '1.25rem',
                            fontWeight: '700',
                            margin: '0 0 6px 0',
                            letterSpacing: '0.5px'
                        }
                    }, 'Deals Banner Manager'),
                    React.createElement('p', {
                        key: 'p',
                        style: {
                            color: 'rgba(255, 255, 255, 0.65)',
                            fontSize: '0.88rem',
                            margin: 0,
                            lineHeight: '1.4'
                        }
                    }, 'Promotional banners upload, update aur delete karein.')
                ]),

                // 3. Right Side Arrow Indicator
                React.createElement('div', {
                    key: 'arrow',
                    style: {
                        color: '#00f2fe',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        opacity: 0.8
                    }
                }, '➔')
            ]),

        );
    } else if (currentPage === 'banner-upload-page') {
        mainElement = React.createElement('div', {
            style: {
                padding: '30px 20px',
                maxWidth: '750px',
                margin: '0 auto',
                color: '#fff',
                fontFamily: "'Segoe UI', Roboto, sans-serif"
            }
        }, [

            // Top Navigation Bar
            React.createElement('div', {
                key: 'top-bar',
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }
            }, [
                React.createElement('button', {
                    key: 'back-btn',
                    onClick: () => { setBannerToEdit(null); setCurrentPage('upload-page'); },
                    style: {
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: '#fff',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        padding: '10px 20px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        backdropFilter: 'blur(10px)',
                        transition: 'all 0.3s ease'
                    }
                }, '⬅ Back to Panel'),

                React.createElement('span', {
                    key: 'tag',
                    style: {
                        background: 'rgba(0, 242, 254, 0.15)',
                        color: '#00f2fe',
                        padding: '6px 14px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        border: '1px solid rgba(0, 242, 254, 0.3)'
                    }
                }, 'MEDIA MANAGER')
            ]),

            // Main Title Header
            React.createElement('h2', {
                key: 'title',
                style: {
                    color: '#ffffff',
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    marginBottom: '25px',
                    letterSpacing: '-0.5px'
                }
            }, bannerToEdit ? '✏️ Edit Banner Details' : '🖼️ Direct Image Upload Studio'),

            // Upload Form Container
            React.createElement('form', {
                key: 'form',
                onSubmit: handleBannerFormSubmit,
                style: {
                    background: 'linear-gradient(145deg, rgba(20, 20, 30, 0.9) 0%, rgba(10, 10, 15, 0.95) 100%)',
                    border: '1px solid rgba(0, 242, 254, 0.3)',
                    padding: '30px',
                    borderRadius: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 15px rgba(0, 242, 254, 0.05)',
                    marginBottom: '45px'
                }
            }, [

                // Text Input Field
                React.createElement('div', { key: 'input-group-1', style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, [
                    React.createElement('label', { key: 'lbl1', style: { color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontWeight: '600' } }, 'BANNER TITLE / PROMO NAME'),
                    React.createElement('input', {
                        key: 'input-title',
                        name: 'title',
                        placeholder: 'Enter Title (e.g. Mega Discount Offer)',
                        defaultValue: bannerToEdit ? bannerToEdit.title : '',
                        required: true,
                        style: {
                            padding: '14px 18px',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            background: 'rgba(0, 0, 0, 0.5)',
                            color: '#fff',
                            fontSize: '0.95rem',
                            outline: 'none'
                        }
                    })
                ]),

                // Customized File Upload Box (Direct File Selector)
                React.createElement('div', { key: 'input-group-2', style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, [
                    React.createElement('label', { key: 'lbl2', style: { color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontWeight: '600' } }, 'SELECT IMAGE FILE'),
                    React.createElement('div', {
                        key: 'file-dropzone',
                        style: {
                            border: '2px dashed rgba(0, 242, 254, 0.4)',
                            borderRadius: '16px',
                            padding: '30px 20px',
                            textAlign: 'center',
                            background: 'rgba(0, 242, 254, 0.02)',
                            cursor: 'pointer',
                            position: 'relative'
                        }
                    }, [
                        React.createElement('div', { key: 'icon', style: { fontSize: '32px', marginBottom: '10px' } }, '📁'),
                        React.createElement('p', { key: 'p1', style: { color: '#fff', fontWeight: 'bold', margin: '0 0 4px 0' } }, 'Click here to choose an image'),
                        React.createElement('p', { key: 'p2', style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', margin: 0 } }, 'Supports PNG, JPG, WEBP formats'),

                        // Native File Input
                        React.createElement('input', {
                            key: 'input-file',
                            name: 'imageFile',
                            type: 'file',
                            accept: 'image/*',
                            required: bannerToEdit ? false : true,
                            style: {
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                opacity: 0,
                                cursor: 'pointer'
                            }
                        })
                    ])
                ]),

                // Submit Button
                React.createElement('button', {
                    key: 'submit-btn',
                    type: 'submit',
                    style: {
                        padding: '16px',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
                        color: '#000',
                        fontWeight: 'bold',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        border: 'none',
                        marginTop: '10px',
                        boxShadow: '0 8px 25px rgba(0, 242, 254, 0.35)',
                        transition: 'all 0.3s ease'
                    }
                }, bannerToEdit ? '💾 Save Changes' : '🚀 Upload Banner Now')
            ]),

            // Banners Preview Section
            React.createElement('div', { key: 'list-section' }, [
                React.createElement('h3', {
                    key: 'list-title',
                    style: { color: '#ffffff', fontSize: '1.3rem', fontWeight: '700', marginBottom: '20px' }
                }, '⚡ Active Promotional Banners'),

                banners.length === 0
                    ? React.createElement('div', {
                        key: 'empty',
                        style: { textAlign: 'center', padding: '40px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '16px', color: 'rgba(255, 255, 255, 0.4)' }
                    }, 'No active banners uploaded yet.')
                    : React.createElement('div', {
                        key: 'banners-grid',
                        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }
                    },
                        banners.map(banner =>
                            React.createElement('div', {
                                key: banner.id,
                                style: {
                                    background: 'rgba(20, 20, 30, 0.7)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '18px',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                                }
                            }, [
                                // Card Top Image Box
                                React.createElement('div', {
                                    key: 'img-box',
                                    style: { width: '100%', height: '140px', overflow: 'hidden', background: '#000' }
                                }, [
                                    React.createElement('img', {
                                        key: 'img',
                                        src: banner.image,
                                        alt: banner.title,
                                        style: { width: '100%', height: '100%', objectFit: 'cover' }
                                    })
                                ]),

                                // Card Bottom Details & Actions
                                React.createElement('div', {
                                    key: 'details',
                                    style: { padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, justifyContent: 'space-between' }
                                }, [
                                    React.createElement('h4', {
                                        key: 'banner-title',
                                        style: { margin: 0, color: '#fff', fontSize: '1rem', fontWeight: '600' }
                                    }, banner.title),

                                    React.createElement('div', {
                                        key: 'btn-actions',
                                        style: { display: 'flex', gap: '10px' }
                                    }, [
                                        React.createElement('button', {
                                            key: 'edit',
                                            onClick: () => setBannerToEdit(banner),
                                            style: {
                                                flex: 1,
                                                padding: '8px',
                                                background: 'rgba(255, 189, 46, 0.15)',
                                                color: '#ffbd2e',
                                                border: '1px solid rgba(255, 189, 46, 0.3)',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: 'bold'
                                            }
                                        }, 'Edit'),
                                        React.createElement('button', {
                                            key: 'del',
                                            onClick: () => handleBannerDelete(banner.id),
                                            style: {
                                                flex: 1,
                                                padding: '8px',
                                                background: 'rgba(255, 71, 87, 0.15)',
                                                color: '#ff4757',
                                                border: '1px solid rgba(255, 71, 87, 0.3)',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontWeight: 'bold'
                                            }
                                        }, 'Delete')
                                    ])
                                ])
                            ])
                        )
                    )
            ])
        ]);
    } else if (currentPage === 'job-upload-form') {
        const jobInputStyle = {
            width: '100%', padding: '14px 18px', margin: '0 0 18px 0', borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box',
            backdropFilter: 'blur(5px)', fontFamily: 'inherit'
        };

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },
            React.createElement('div', { style: { fontSize: '3.5rem', marginBottom: '10px' } }, '💼'),
            React.createElement('h2', {
                style: { background: 'linear-gradient(45deg, #00f2fe, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '2rem', marginBottom: '25px', textAlign: 'center' }
            }, jobToEdit ? 'Job Edit Karein ✏️' : 'Nai Job Post Karein 🚀'),

            // FORM CARD (key isliye taake Edit click karne par fields fresh values ke sath refresh hon)
            React.createElement('form', {
                key: jobToEdit ? `edit-${jobToEdit.id}` : 'new-job',
                onSubmit: handleJobFormSubmit,
                style: {
                    width: '100%', maxWidth: '500px', background: 'rgba(20, 20, 30, 0.75)', padding: '35px 30px',
                    borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(20px)', boxSizing: 'border-box', marginBottom: '40px'
                }
            },
                React.createElement('label', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' } }, 'Job Title'),
                React.createElement('input', { type: 'text', name: 'title', placeholder: 'e.g. WordPress Developer', defaultValue: jobToEdit ? jobToEdit.title : '', required: true, style: jobInputStyle }),

                React.createElement('label', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' } }, 'Salary'),
                React.createElement('input', { type: 'text', name: 'salary', placeholder: 'e.g. PKR 50,000 - 80,000', defaultValue: jobToEdit ? jobToEdit.salary : '', style: jobInputStyle }),

                React.createElement('label', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' } }, 'Job Description'),
                React.createElement('textarea', { name: 'description', placeholder: 'Job ki tafseel yahan likhein...', defaultValue: jobToEdit ? jobToEdit.description : '', required: true, rows: 5, style: { ...jobInputStyle, resize: 'vertical', fontFamily: 'inherit' } }),

                React.createElement('button', {
                    type: 'submit', className: 'card-btn',
                    style: { width: '100%', marginTop: '10px', padding: '14px', fontSize: '1rem', fontWeight: '700', background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 20px rgba(255, 0, 128, 0.35)' }
                }, jobToEdit ? 'Job Update Karein ✅' : 'Job Post Karein 🚀')
            ),

            // POSTED JOBS LIST (Admin Manage Section)
            React.createElement('div', { style: { width: '100%', maxWidth: '500px' } },
                React.createElement('h3', { style: { color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '16px', textAlign: 'left' } }, '📋 Posted Jobs'),

                jobs.length === 0 ? React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' } }, 'Abhi koi job post nahi hui.') :
                    jobs.map(job => React.createElement('div', {
                        key: job.id,
                        style: { background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '14px', padding: '16px 18px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }
                    },
                        React.createElement('div', null,
                            React.createElement('p', { style: { color: '#fff', fontWeight: '700', fontSize: '0.95rem', margin: 0 } }, job.title),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', margin: '4px 0 0' } }, job.salary || 'Salary not mentioned')
                        ),
                        React.createElement('div', { style: { display: 'flex', gap: '8px' } },
                            React.createElement('button', { onClick: toEditJobForm(job), style: { padding: '8px 14px', fontSize: '0.8rem', fontWeight: '600', color: '#00f2fe', background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.35)', borderRadius: '10px', cursor: 'pointer' } }, 'Edit ✏️'),
                            React.createElement('button', { onClick: () => handleJobDelete(job.id), style: { padding: '8px 14px', fontSize: '0.8rem', fontWeight: '600', color: '#ff3366', background: 'rgba(255, 51, 102, 0.1)', border: '1px solid rgba(255, 51, 102, 0.35)', borderRadius: '10px', cursor: 'pointer' } }, 'Delete 🗑️')
                        )
                    ))
            )
        );
    } else if (currentPage === 'available-jobs') {
        mainElement = React.createElement('main', {
            className: 'services-page',
            style: {
                padding: '20px 14px', // Mobile par sides se safe space
                boxSizing: 'border-box',
                width: '100%',
                overflowX: 'hidden'
            }
        },
            // HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 16px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '20px',
                    padding: 'clamp(8px, 2.5vw, 12px) clamp(16px, 4vw, 24px)',
                    width: 'fit-content',
                    maxWidth: '95%',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        fontSize: 'clamp(1.2rem, 5vw, 2.2rem)', // Mobile par chota, desktop par bara
                        fontWeight: '800',
                        letterSpacing: '0.5px',
                        textAlign: 'center',
                        margin: '0',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Available Jobs 💼')
            ),

            React.createElement('p', {
                style: {
                    color: 'rgba(255, 255, 255, 0.65)',
                    fontSize: 'clamp(0.82rem, 3.2vw, 0.95rem)',
                    textAlign: 'center',
                    marginBottom: 'clamp(24px, 5vw, 40px)',
                    maxWidth: '500px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    padding: '0 10px',
                    lineHeight: '1.5'
                }
            }, 'Check out the openings below to join the Apex Code team.'),

            // JOBS GRID
            jobs.length === 0 ? React.createElement('p', {
                style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', textAlign: 'center', padding: '0 15px' }
            }, 'There are no vacancies available at the moment. Please try again later.') :

                React.createElement('div', {
    style: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'stretch',
        gap: 'clamp(24px, 4vw, 38px)',
        width: '100%',
        maxWidth: '1220px',
        margin: '0 auto',
        padding: '16px',
        boxSizing: 'border-box',
        fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }
},
    jobs.map(job => React.createElement('div', {
        key: job.id,
        className: 'card',
        style: {
            position: 'relative',
            background: 'linear-gradient(165deg, #141829 0%, #0b0e18 52%, #070910 100%)',
            borderRadius: '32px',
            padding: 'clamp(28px, 5vw, 38px) clamp(24px, 4.5vw, 34px) clamp(26px, 4.5vw, 34px)',
            boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)',
            textAlign: 'left',
            maxWidth: '430px',
            width: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '26px',
            overflow: 'hidden',
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        },
        onMouseEnter: (e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = '0 40px 85px -12px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(0, 242, 254, 0.42), 0 0 45px rgba(0, 242, 254, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.25)';
        },
        onMouseLeave: (e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)';
        }
    },
        // 🌌 SUBTLE LUXURY MESH GRID OVERLAY
        React.createElement('div', {
            style: {
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 75%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 75%)',
                pointerEvents: 'none',
                zIndex: 0
            }
        }),

        // ✨ AMBIENT CYAN LIGHT AURA (TOP-RIGHT)
        React.createElement('div', {
            style: {
                position: 'absolute',
                top: '-70px',
                right: '-70px',
                width: '210px',
                height: '210px',
                background: 'radial-gradient(circle, rgba(0, 242, 254, 0.16) 0%, transparent 68%)',
                pointerEvents: 'none',
                zIndex: 0
            }
        }),

        // ✨ AMBIENT MAGENTA-GOLD LIGHT AURA (BOTTOM-LEFT)
        React.createElement('div', {
            style: {
                position: 'absolute',
                bottom: '-80px',
                left: '-60px',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(255, 0, 127, 0.12) 0%, transparent 68%)',
                pointerEvents: 'none',
                zIndex: 0
            }
        }),

        // 🌟 TOP PRISMATIC ACCENT LINE
        React.createElement('div', {
            style: {
                position: 'absolute',
                top: 0,
                left: '10%',
                right: '10%',
                height: '3px',
                borderRadius: '0 0 8px 8px',
                background: 'linear-gradient(90deg, transparent 0%, #00f2fe 30%, #a855f7 55%, #ff007f 80%, transparent 100%)',
                boxShadow: '0 2px 18px rgba(0, 242, 254, 0.65)',
                zIndex: 2
            }
        }),

        // 👑 HEADER ROW: 3D ICON EMBLEM & STATUS PILL
        React.createElement('div', {
            style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                position: 'relative',
                zIndex: 1
            }
        },
            // Architectural Icon Container
            React.createElement('div', {
                style: {
                    width: '64px',
                    height: '64px',
                    borderRadius: '20px',
                    background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(0, 242, 254, 0.06) 100%)',
                    border: '1px solid rgba(0, 242, 254, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.75rem',
                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
                    flexShrink: 0
                }
            }, '💼'),

            // Crisp Editorial Status Badge
            React.createElement('div', {
                style: {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(255, 0, 127, 0.09)',
                    border: '1px solid rgba(255, 0, 127, 0.35)',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    boxShadow: '0 4px 16px rgba(255, 0, 127, 0.15)'
                }
            },
                React.createElement('span', {
                    style: {
                        width: '7px',
                        height: '7px',
                        backgroundColor: '#ff2a9d',
                        borderRadius: '50%',
                        boxShadow: '0 0 10px #ff007f',
                        flexShrink: 0
                    }
                }),
                React.createElement('span', {
                    style: {
                        color: '#ff70b8',
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        lineHeight: '1',
                        whiteSpace: 'nowrap'
                    }
                }, 'HIRING NOW')
            )
        ),

        // 📝 EDITORIAL TYPOGRAPHY & COMPENSATION CARD
        React.createElement('div', {
            style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                position: 'relative',
                zIndex: 1
            }
        },
            // Main Role Title with Precision Alignment
            React.createElement('div', {
                style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px'
                }
            },
                React.createElement('span', {
                    style: {
                        color: '#64748b',
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        lineHeight: '1.2'
                    }
                }, 'CAREER OPPORTUNITY'),

                React.createElement('h3', {
                    style: {
                        color: '#f8fafc',
                        fontSize: 'clamp(1.4rem, 4.5vw, 1.72rem)',
                        fontWeight: '800',
                        margin: '0',
                        lineHeight: '1.25',
                        letterSpacing: '-0.025em',
                        wordBreak: 'break-word',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }
                }, job.title)
            ),

            // Luxury Compensation Panel
            React.createElement('div', {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    border: '1px solid rgba(0, 242, 254, 0.2)',
                    padding: '12px 16px',
                    borderRadius: '18px',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                }
            },
                React.createElement('div', {
                    style: {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px'
                    }
                },
                    React.createElement('span', {
                        style: {
                            color: '#94a3b8',
                            fontSize: '0.68rem',
                            fontWeight: '700',
                            letterSpacing: '0.13em',
                            textTransform: 'uppercase',
                            lineHeight: '1'
                        }
                    }, 'SALARY PACKAGE'),

                    React.createElement('span', {
                        style: {
                            color: '#00f2fe',
                            fontSize: 'clamp(1rem, 3.5vw, 1.15rem)',
                            fontWeight: '800',
                            letterSpacing: '-0.01em',
                            lineHeight: '1.3'
                        }
                    }, job.salary || 'Competitive / Negotiable')
                ),

                React.createElement('div', {
                    style: {
                        width: '36px',
                        height: '36px',
                        borderRadius: '12px',
                        background: 'rgba(0, 242, 254, 0.1)',
                        border: '1px solid rgba(0, 242, 254, 0.22)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.05rem',
                        flexShrink: 0
                    }
                }, '💎')
            )
        ),

        // 🛠️ LUXURY ACTION BAR
        React.createElement('div', {
            style: {
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                width: '100%',
                marginTop: '4px',
                paddingTop: '18px',
                borderTop: '1px solid rgba(255, 255, 255, 0.07)',
                position: 'relative',
                zIndex: 1
            }
        },
            // Frosted Glass Details Button
            React.createElement('button', {
                onClick: () => setSelectedJobDescription(job),
                style: {
                    flex: '1 1 130px',
                    padding: '15px 14px',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.035)',
                    color: '#e2e8f0',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    fontSize: '0.9rem',
                    fontWeight: '700',
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px'
                },
                onMouseEnter: (e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.09)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)';
                    e.currentTarget.style.color = '#ffffff';
                },
                onMouseLeave: (e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.035)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                    e.currentTarget.style.color = '#e2e8f0';
                }
            }, 'Details'),

            // Signature Prismatic Apply Button
            React.createElement('button', {
                onClick: toJobApplyForm(job),
                style: {
                    flex: '1.35 1 145px',
                    padding: '15px 18px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #00f2fe 0%, #3b82f6 50%, #ff007f 100%)',
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '0.92rem',
                    fontWeight: '800',
                    letterSpacing: '0.03em',
                    textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
                    cursor: 'pointer',
                    boxShadow: '0 10px 25px rgba(0, 242, 254, 0.25), 0 4px 15px rgba(255, 0, 127, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.35)',
                    transition: 'all 0.25s ease',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px'
                },
                onMouseEnter: (e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 14px 32px rgba(0, 242, 254, 0.42), 0 6px 20px rgba(255, 0, 127, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.5)';
                },
                onMouseLeave: (e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 242, 254, 0.25), 0 4px 15px rgba(255, 0, 127, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.35)';
                }
            }, 'Apply Now')
        )
    ))
),

            // 2. YEH WALA BLOCK HAMESHA SHOW HOGA
            renderAvailableJobsBlocks(),

            // DESCRIPTION MODAL (Mobile Safe + Scrollable)
            selectedJobDescription ? React.createElement('div', {
                onClick: () => setSelectedJobDescription(null),
                style: {
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(5px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 9999, padding: '16px', boxSizing: 'border-box'
                }
            },
                React.createElement('div', {
                    onClick: (e) => e.stopPropagation(),
                    style: {
                        background: 'rgba(20, 20, 30, 0.96)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '22px',
                        padding: 'clamp(22px, 5vw, 35px) clamp(18px, 4.5vw, 30px)',
                        maxWidth: '450px',
                        width: '100%',
                        maxHeight: '85vh', // Mobile par screen se bahar nahi jayega
                        overflowY: 'auto', // Agar description lambi ho to scroll hoga
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
                        position: 'relative',
                        boxSizing: 'border-box'
                    }
                },
                    React.createElement('button', {
                        onClick: () => setSelectedJobDescription(null),
                        style: {
                            position: 'absolute',
                            top: '12px',
                            right: '14px',
                            background: 'rgba(255,255,255,0.08)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'rgba(255,255,255,0.8)',
                            fontSize: '1rem',
                            cursor: 'pointer'
                        }
                    }, '✖'),
                    React.createElement('h3', {
                        style: {
                            color: '#00f2fe',
                            fontSize: 'clamp(1.15rem, 4.5vw, 1.4rem)',
                            fontWeight: '700',
                            marginBottom: '6px',
                            paddingRight: '28px', // Close button se na takraye
                            wordBreak: 'break-word'
                        }
                    }, selectedJobDescription.title),
                    React.createElement('p', {
                        style: {
                            color: 'rgba(255,255,255,0.55)',
                            fontSize: 'clamp(0.8rem, 3vw, 0.85rem)',
                            marginBottom: '16px'
                        }
                    }, selectedJobDescription.salary || 'Salary: Negotiable'),
                    React.createElement('p', {
                        style: {
                            color: 'rgba(255,255,255,0.85)',
                            fontSize: 'clamp(0.85rem, 3.3vw, 0.95rem)',
                            lineHeight: '1.65',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                            margin: 0
                        }
                    }, selectedJobDescription.description)
                )
            ) : null
        );
    } else if (currentPage === 'job-apply-form' && selectedJobForApply) {
        const handleApplySubmit = (e) => {
            e.preventDefault();
            const form = e.target;
            const fd = new FormData(form);
            const btn = form.querySelector('button[type="submit"]');

            if (btn) {
                btn.innerText = 'Submitting... ⏳';
                btn.disabled = true;
            }

            fetch('https://formspree.io/f/mqeoolep', {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    _subject: 'New Job Application: ' + selectedJobForApply.title,
                    Job_Title: selectedJobForApply.title,
                    Job_Salary: selectedJobForApply.salary || 'N/A',
                    Applicant_Name: fd.get('name'),
                    Email: fd.get('email'),
                    Phone: fd.get('phone'),
                    Address: fd.get('address'),
                    Experience: fd.get('experience')
                })
            })
                .then(() => {
                    form.reset();
                    setCurrentPage('thank-you');
                })
                .catch(() => {
                    form.reset();
                    setCurrentPage('thank-you');
                });
        };

        const inputStyle = {
            width: '100%',
            padding: '14px 18px',
            marginTop: '8px',
            marginBottom: '20px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box',
            backdropFilter: 'blur(5px)'
        };

        const labelStyle = {
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '0.95rem',
            fontWeight: '600',
            letterSpacing: '0.5px'
        };

        // Yahan hum mainElement ko assign kar rahe hain taake index.html ka main skeleton, Header aur Footer break na ho
        mainElement = React.createElement('div', {
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },
            // Back / Cancel Button
            React.createElement('button', {
                className: 'card-btn',
                style: { marginBottom: '25px', borderColor: 'rgba(255,255,255,0.3)', padding: '8px 20px' },
                onClick: () => setCurrentPage('available-jobs')
            }, '← Back to Jobs'),

            // Premium Heading Badge
            React.createElement('div', {
                style: {
                    display: 'table', margin: '0 auto 20px', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '24px',
                    padding: '12px 32px', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '2.1rem', fontWeight: '800', textAlign: 'center', margin: '0',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Apply for: ' + selectedJobForApply.title)
            ),

            React.createElement('p', {
                className: 'services-sub-text',
                style: { color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', marginBottom: '35px', textAlign: 'center' }
            }, 'Estimated Salary: ' + (selectedJobForApply.salary || 'N/A')),

            // Form Card
            React.createElement('form', {
                onSubmit: handleApplySubmit,
                style: {
                    width: '100%',
                    maxWidth: '600px',
                    background: 'rgba(20, 20, 30, 0.65)',
                    padding: 'clamp(20px, 5vw, 40px) clamp(16px, 4.5vw, 40px)', // Mobile par compact padding
                    borderRadius: 'clamp(18px, 4vw, 24px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    boxSizing: 'border-box',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(12px, 3vw, 16px)'
                }
            },
                React.createElement('div', { style: { width: '100%' } },
                    React.createElement('label', {
                        style: { ...labelStyle, fontSize: 'clamp(0.85rem, 3.2vw, 0.95rem)', display: 'block', marginBottom: '6px' }
                    }, '👤 Full Name'),
                    React.createElement('input', {
                        name: 'name',
                        type: 'text',
                        required: true,
                        style: { ...inputStyle, width: '100%', boxSizing: 'border-box', fontSize: 'clamp(0.9rem, 3.5vw, 1rem)', padding: 'clamp(10px, 3vw, 12px)' }
                    })
                ),
                React.createElement('div', { style: { width: '100%' } },
                    React.createElement('label', {
                        style: { ...labelStyle, fontSize: 'clamp(0.85rem, 3.2vw, 0.95rem)', display: 'block', marginBottom: '6px' }
                    }, '✉️ Email Address'),
                    React.createElement('input', {
                        name: 'email',
                        type: 'email',
                        required: true,
                        style: { ...inputStyle, width: '100%', boxSizing: 'border-box', fontSize: 'clamp(0.9rem, 3.5vw, 1rem)', padding: 'clamp(10px, 3vw, 12px)' }
                    })
                ),
                React.createElement('div', { style: { width: '100%' } },
                    React.createElement('label', {
                        style: { ...labelStyle, fontSize: 'clamp(0.85rem, 3.2vw, 0.95rem)', display: 'block', marginBottom: '6px' }
                    }, '📞 Phone Number'),
                    React.createElement('input', {
                        name: 'phone',
                        type: 'tel',
                        required: true,
                        style: { ...inputStyle, width: '100%', boxSizing: 'border-box', fontSize: 'clamp(0.9rem, 3.5vw, 1rem)', padding: 'clamp(10px, 3vw, 12px)' }
                    })
                ),
                React.createElement('div', { style: { width: '100%' } },
                    React.createElement('label', {
                        style: { ...labelStyle, fontSize: 'clamp(0.85rem, 3.2vw, 0.95rem)', display: 'block', marginBottom: '6px' }
                    }, '📍 Current Address'),
                    React.createElement('textarea', {
                        name: 'address',
                        rows: 2,
                        required: true,
                        style: { ...inputStyle, width: '100%', boxSizing: 'border-box', fontSize: 'clamp(0.9rem, 3.5vw, 1rem)', padding: 'clamp(10px, 3vw, 12px)', resize: 'none' }
                    })
                ),
                React.createElement('div', { style: { width: '100%' } },
                    React.createElement('label', {
                        style: { ...labelStyle, fontSize: 'clamp(0.85rem, 3.2vw, 0.95rem)', display: 'block', marginBottom: '6px' }
                    }, '💼 Professional Experience'),
                    React.createElement('textarea', {
                        name: 'experience',
                        rows: 4,
                        placeholder: 'Apna relevant experience ya technical stack tafseel se likhein...',
                        required: true,
                        style: { ...inputStyle, width: '100%', boxSizing: 'border-box', fontSize: 'clamp(0.9rem, 3.5vw, 1rem)', padding: 'clamp(10px, 3vw, 12px)', resize: 'none' }
                    })
                ),

                React.createElement('div', {
                    style: {
                        display: 'flex',
                        flexWrap: 'wrap', // Choti screens par buttons neatly stack honge
                        gap: 'clamp(10px, 3vw, 15px)',
                        marginTop: '8px',
                        width: '100%'
                    }
                },
                    React.createElement('button', {
                        type: 'submit',
                        className: 'card-btn',
                        style: {
                            flex: '2 1 180px', // Mobile par poori width le sake agar jagah kam ho
                            padding: 'clamp(12px, 3.5vw, 14px) 16px',
                            fontSize: 'clamp(0.88rem, 3.5vw, 1rem)',
                            fontWeight: '700',
                            background: 'linear-gradient(45deg, #00f2fe, #ff0080)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(0, 242, 254, 0.3)',
                            whiteSpace: 'nowrap'
                        }
                    }, 'Submit Application 🚀'),

                    React.createElement('button', {
                        type: 'button',
                        className: 'card-btn',
                        style: {
                            flex: '1 1 100px',
                            padding: 'clamp(12px, 3.5vw, 14px) 16px',
                            fontSize: 'clamp(0.88rem, 3.5vw, 1rem)',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.6)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '12px',
                            cursor: 'pointer'
                        },
                        onClick: () => setCurrentPage('available-jobs')
                    }, 'Cancel')
                )
            )
        );
    } else if (currentPage === 'contact-us-form') {

        // Premium Dark Glassmorphism Input Styling
        const inputStyle = {
            width: '100%', padding: '14px 18px', margin: '12px 0', borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box',
            transition: 'all 0.3s ease', backdropFilter: 'blur(5px)'
        };

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },

            // Wapas Card Par Jane Ka Button
            React.createElement('button', {
                className: 'card-btn',
                style: { marginBottom: '20px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.3)' },
                onClick: () => setCurrentPage('contact-us')
            }, '← Back to Contact Options'),

            // 👑 PREMIUM BORDERED HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'table', margin: '0 auto 20px', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '24px',
                    padding: '12px 32px', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '2.3rem', fontWeight: '800', letterSpacing: '1.5px', textAlign: 'center', margin: '0', display: 'flex', alignItems: 'center', gap: '12px',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)', filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Send Us A Message 📩')
            ),

            // 📝 NAYI DETAIL/TEXT (HEADING KE NEECHAY, FORM SE OOPAR)
            React.createElement('p', {
                className: 'services-sub-text',
                style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '35px', textAlign: 'center', maxWidth: '550px' }
            }, 'Please fill out the form below with your details and inquiry. Our support team will get back to you via email or WhatsApp shortly.'),

            // 🚀 PREMIUM UNIFIED CARD — FORM + IMAGE EK HI GLASS CONTAINER MEIN
            React.createElement('div', {
                style: {
                    position: 'relative',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                    width: '100%',
                    maxWidth: '1000px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                    background: 'linear-gradient(145deg, rgba(25,25,38,0.75), rgba(10,10,16,0.85))',
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)'
                }
            },
                // ✨ Ambient glow blobs — premium lighting touch
                React.createElement('div', {
                    style: {
                        position: 'absolute', top: '-70px', left: '-70px', width: '200px', height: '200px',
                        background: 'radial-gradient(circle, rgba(0,242,254,0.25), transparent 70%)',
                        filter: 'blur(10px)', pointerEvents: 'none', zIndex: 0
                    }
                }),
                React.createElement('div', {
                    style: {
                        position: 'absolute', bottom: '-80px', right: '-80px', width: '220px', height: '220px',
                        background: 'radial-gradient(circle, rgba(255,0,128,0.22), transparent 70%)',
                        filter: 'blur(15px)', pointerEvents: 'none', zIndex: 0
                    }
                }),

                // 💎 LEFT: FORM
                React.createElement('form', {
                    onSubmit: handleFormSubmit,
                    style: {
                        flex: '1 1 400px',
                        padding: '48px 42px',
                        boxSizing: 'border-box',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    React.createElement('input', { type: 'hidden', name: '_subject', value: 'New Message from Apex Code Contact Form!' }),

                    React.createElement('input', { type: 'text', name: 'Name', placeholder: '👤 Your Full Name', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'email', name: 'Email', placeholder: '✉️ Your Email Address', required: true, style: inputStyle }),
                    React.createElement('textarea', { name: 'Message', placeholder: '💬 Type your message here...', rows: '5', required: true, style: { ...inputStyle, resize: 'none' } }),

                    React.createElement('button', {
                        type: 'submit',
                        className: 'card-btn',
                        style: {
                            width: '100%', marginTop: '25px', padding: '14px', fontSize: '18px', fontWeight: '600',
                            background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none',
                            borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 128, 0.35)'
                        }
                    }, 'Send Message 🚀')
                ),

                // 🎨 RIGHT: IMAGE
                React.createElement('div', {
                    style: {
                        flex: '1 1 380px',
                        minHeight: '420px',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    React.createElement('img', {
                        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                        alt: 'Apex Code Tech Contact Illustration',
                        style: {
                            position: 'absolute', inset: 0,
                            width: '100%', height: '100%',
                            objectFit: 'cover',
                            filter: 'brightness(0.85) contrast(1.15) saturate(1.1)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(100deg, rgba(12,12,20,0.9) 0%, rgba(12,12,20,0.15) 35%, transparent 60%)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
                            background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                            opacity: 0.6
                        }
                    })
                )
            ) // Unified Card ends here
        );
        // 1️⃣ CONTACT US MAIN PAGE (AB IS MEIN 2 CARDS HONGAY)
        // 1️⃣ CONTACT US MAIN PAGE (AB IS MEIN 2 CARDS HONGAY)
        // 1️⃣ CONTACT US MAIN PAGE (AB IS MEIN 2 CARDS HONGAY)
    } else if (currentPage === 'contact-us') {

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }
        },
            // Premium Bordered Heading Badge
            React.createElement('div', {
                style: {
                    display: 'table', margin: '0 auto 20px', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '24px',
                    padding: '12px 32px', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '2.3rem', fontWeight: '800', letterSpacing: '1.5px', textAlign: 'center', margin: '0', display: 'flex', alignItems: 'center', gap: '12px',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)', filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Contact & Support 📞')
            ),

            React.createElement('p', {
                className: 'services-sub-text',
                style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '40px', textAlign: 'center', maxWidth: '600px' }
            }, 'Welcome to Apex Code Support. Choose an option below to connect with our business team or log an official complaint.'),

            // CARDS CONTAINER (Flex wrapper for side-by-side responsive layout)
            React.createElement('div', {
                style: {
                    display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', width: '100%', maxWidth: '900px', marginTop: '10px'
                }
            },
                // CARD 1: GET IN TOUCH
                React.createElement('div', {
                    className: 'service-card hyper-premium-card',
                    style: {
                        background: 'rgba(10, 11, 18, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(0, 242, 254, 0.03)',
                        backdropFilter: 'blur(30px)',
                        WebkitBackdropFilter: 'blur(30px)',
                        padding: '50px 35px 40px',
                        borderRadius: '32px',
                        textAlign: 'left', // Professional asymmetric text alignment
                        flex: '1 1 380px',
                        maxWidth: '420px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        position: 'relative',
                        overflow: 'hidden'
                    }
                },
                    // 1. TOP HARDWARE ACCENT BAR (Elite cyber glow strip)
                    React.createElement('div', {
                        style: {
                            position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                            background: 'linear-gradient(90deg, transparent, #00f2fe, #4facfe, transparent)',
                            filter: 'drop-shadow(0 2px 8px rgba(0, 242, 254, 0.8))'
                        }
                    }),

                    // 2. BACKGROUND LIGHT MESH (Subtle radial spot gradient inside card)
                    React.createElement('div', {
                        style: {
                            position: 'absolute', top: '-100px', right: '-100px', width: '250px', height: '250px',
                            background: 'radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, transparent 70%)',
                            pointerEvents: 'none'
                        }
                    }),

                    React.createElement('div', null,
                        // FLOATING ICON WRAPPER WITH FROSTED BACKDROP
                        React.createElement('div', {
                            style: {
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                width: '70px', height: '70px', borderRadius: '20px',
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
                                border: '1px solid rgba(255,255,255,0.1)', marginBottom: '30px',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                            }
                        },
                            React.createElement('span', { style: { fontSize: '2.5rem', filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))' } }, '📩')
                        ),

                        // SPLIT-COLOR TYPOGRAPHY WITH INTERACTIVE LIVE BADGE INLINE
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' } },
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-0.5px', margin: '0' }
                            }, 'General Inquiry'),

                            // Micro pill badge
                            React.createElement('div', {
                                style: {
                                    display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(0, 242, 254, 0.08)',
                                    padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(0, 242, 254, 0.15)'
                                }
                            },
                                React.createElement('span', { style: { width: '6px', height: '6px', backgroundColor: '#00f2fe', borderRadius: '50%', boxShadow: '0 0 6px #00f2fe' } }),
                                React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' } }, 'Live')
                            )
                        ),

                        // CLEAN HIGH-CONTRAST DESCRIPTION
                        React.createElement('p', {
                            style: { color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '40px' }
                        }, 'Have a groundbreaking project idea or custom development infrastructure request? Initiate direct alignment with our engineering core to deploy clean solutions.')
                    ),

                    // 3. VERCEL-STYLE STYLISH BUTTON WITH ANCHORED BORDER
                    React.createElement('button', {
                        className: 'card-btn enterprise-action',
                        onClick: () => setCurrentPage('contact-us-form'),
                        style: {
                            width: '100%', padding: '16px',
                            background: '#fff', // White buttons over pure dark layouts look incredibly expensive
                            color: '#050508',
                            border: '1px solid #fff', borderRadius: '14px',
                            fontSize: '1rem', fontWeight: '800', cursor: 'pointer',
                            boxShadow: '0 12px 30px rgba(255, 255, 255, 0.1)',
                            transition: 'all 0.2s ease-in-out',
                            letterSpacing: '-0.2px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }
                    },
                        'Open Contact Form',
                        React.createElement('span', { style: { fontSize: '1.1rem', transform: 'translateY(-1px)' } }, '→')
                    )
                ),

                // CARD 2: LAUNCH A COMPLAIN (NEW 💥)
                React.createElement('div', {
                    className: 'service-card hyper-premium-card critical-alert',
                    style: {
                        background: 'rgba(12, 10, 15, 0.85)', // Darker obsidian tone for safety/critical look
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        boxShadow: '0 30px 70px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 50px rgba(255, 0, 128, 0.02)',
                        backdropFilter: 'blur(30px)',
                        WebkitBackdropFilter: 'blur(30px)',
                        padding: '50px 35px 40px',
                        borderRadius: '32px',
                        textAlign: 'left', // Matching the elite asymmetric alignment
                        flex: '1 1 380px',
                        maxWidth: '420px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        position: 'relative',
                        overflow: 'hidden'
                    }
                },
                    // 1. TOP CRITICAL HARDWARE ACCENT BAR (Premium Neon Rose/Orange glow strip)
                    React.createElement('div', {
                        style: {
                            position: 'absolute', top: '0', left: '40px', right: '40px', height: '3px',
                            background: 'linear-gradient(90deg, transparent, #ff0080, #ff8c00, transparent)',
                            filter: 'drop-shadow(0 2px 8px rgba(255, 0, 128, 0.8))'
                        }
                    }),

                    // 2. BACKGROUND HEAT MESH (Subtle radial warming glow inside the top right corner)
                    React.createElement('div', {
                        style: {
                            position: 'absolute', top: '-100px', right: '-100px', width: '250px', height: '250px',
                            background: 'radial-gradient(circle, rgba(255, 0, 128, 0.06) 0%, transparent 70%)',
                            pointerEvents: 'none'
                        }
                    }),

                    React.createElement('div', null,
                        // FLOATING ICON WRAPPER WITH FROSTED BACKDROP
                        React.createElement('div', {
                            style: {
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                width: '70px', height: '70px', borderRadius: '20px',
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
                                border: '1px solid rgba(255,255,255,0.1)', marginBottom: '30px',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                            }
                        },
                            React.createElement('span', { style: { fontSize: '2.3rem', filter: 'drop-shadow(0 4px 10px rgba(255, 0, 128, 0.35))' } }, '⚠️')
                        ),

                        // HEADING & MICRO DYNAMIC PRIORITY BADGE
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' } },
                            React.createElement('h3', {
                                style: { color: '#fff', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-0.5px', margin: '0' }
                            }, 'Launch a Complaint'),

                            // Micro Priority pill badge
                            React.createElement('div', {
                                style: {
                                    display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 0, 128, 0.08)',
                                    padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(255, 0, 128, 0.18)'
                                }
                            },
                                React.createElement('span', { style: { width: '6px', height: '6px', backgroundColor: '#ff0080', borderRadius: '50%', boxShadow: '0 0 6px #ff0080' } }),
                                React.createElement('span', { style: { color: '#ff0080', fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' } }, 'Priority')
                            )
                        ),

                        // HIGH-CONTRAST DESCRIPTION TEXT
                        React.createElement('p', {
                            style: { color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '40px' }
                        }, 'Facing technical anomalies, billing discrepancies, or infrastructure delays? Log your ticket into our priority stream for instant cross-departmental escalations.')
                    ),

                    // 3. SOLID PREMIUM WHITE ACTION BUTTON WITH ANCHORED BORDER
                    React.createElement('button', {
                        className: 'card-btn enterprise-action urgent-btn',
                        onClick: () => setCurrentPage('complain-form'),
                        style: {
                            width: '100%', padding: '16px',
                            background: '#fff',
                            color: '#0a0508',
                            border: '1px solid #fff', borderRadius: '14px',
                            fontSize: '1rem', fontWeight: '800', cursor: 'pointer',
                            boxShadow: '0 12px 30px rgba(255, 255, 255, 0.1)',
                            transition: 'all 0.2s ease-in-out',
                            letterSpacing: '-0.2px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }
                    },
                        'File Complaint',
                        React.createElement('span', { style: { fontSize: '1.1rem', transform: 'translateY(-1px)' } }, '🚨')
                    )
                ),
                React.createElement('div', {
                    className: 'support-detailed-showcase',
                    style: {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '50px',
                        maxWidth: '900px',
                        width: '100%',
                        marginTop: '40px'
                    }
                },
                    // SECTION 1: GLOBAL REMOTE ENGINEERING (Image Right)
                    React.createElement('div', {
                        style: {
                            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '30px',
                            backgroundColor: 'rgba(20, 20, 30, 0.45)', border: '1px solid rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(15px)', borderRadius: '24px', padding: '35px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 400px', textAlign: 'left' } },
                            React.createElement('h4', {
                                style: { color: '#fff', fontSize: '1.6rem', fontWeight: '700', marginBottom: '12px', background: 'linear-gradient(90deg, #00f2fe, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                            }, '01. Global Remote Infrastructure'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.75)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '0' }
                            }, 'As a global remote company, our software engineering and web development pipelines are built for seamless distributed collaboration. We bridge regional boundaries to deliver high-performance web architecture, stable database integrations via MongoDB Atlas, and production-ready deployments instantly.')
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop', // <-- Replace with your Image 1 URL
                                alt: 'Global Infrastructure',
                                style: { width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '16px', border: '1px solid rgba(0, 242, 254, 0.2)', boxShadow: '0 10px 30px rgba(0, 242, 254, 0.15)' }
                            })
                        )
                    ),

                    // SECTION 2: WEB MONETIZATION & DEVELOPMENT (Image Left)
                    React.createElement('div', {
                        style: {
                            display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', justifyContent: 'space-between', gap: '30px',
                            backgroundColor: 'rgba(20, 20, 30, 0.45)', border: '1px solid rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(15px)', borderRadius: '24px', padding: '35px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 300px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop', // <-- Replace with your Image 2 URL
                                alt: 'Web Optimization',
                                style: { width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '16px', border: '1px solid rgba(255, 0, 128, 0.2)', boxShadow: '0 10px 30px rgba(255, 0, 128, 0.15)' }
                            })
                        ),
                        React.createElement('div', { style: { flex: '1 1 400px', textAlign: 'left' } },
                            React.createElement('h4', {
                                style: { color: '#fff', fontSize: '1.6rem', fontWeight: '700', marginBottom: '12px', background: 'linear-gradient(90deg, #ff0080, #ff8c00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                            }, '02. Monetization & Traffic Scaling'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.75)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '0' }
                            }, 'Optimize your web applications to maximize performance and ad revenue placement seamlessly. We build UI workflows that integrate robust asset distribution setups with ad networks and modern monetization scripts, ensuring clean user retention while keeping your Core Web Vitals fully optimized.')
                        )
                    ),

                    // SECTION 3: REVOLUTIONARY AI & FULL-STACK INTEGRATIONS (Image Right)
                    React.createElement('div', {
                        style: {
                            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '30px',
                            backgroundColor: 'rgba(20, 20, 30, 0.45)', border: '1px solid rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(15px)', borderRadius: '24px', padding: '35px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                        }
                    },
                        React.createElement('div', { style: { flex: '1 1 400px', textAlign: 'left' } },
                            React.createElement('h4', {
                                style: { color: '#fff', fontSize: '1.6rem', fontWeight: '700', marginBottom: '12px', background: 'linear-gradient(90deg, #00f2fe, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                            }, '03. Enterprise AI & System Auditing'),
                            React.createElement('p', {
                                style: { color: 'rgba(255, 255, 255, 0.75)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '0' }
                            }, 'Leverage elite artificial intelligence modules and continuous integration setups via automated platforms. Our full-stack diagnostics identify service latencies, structural overheads, and security compliance loops to ensure that your customer queries and application data flow smoothly under any stress.')
                        ),
                        React.createElement('div', { style: { flex: '1 1 300px', display: 'flex', justifyContent: 'center' } },
                            React.createElement('img', {
                                src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop', // <-- Replace with your Image 3 URL
                                alt: 'AI Integration',
                                style: { width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.15)', boxShadow: '0 10px 30px rgba(255, 255, 255, 0.1)' }
                            })
                        )
                    ),
                    React.createElement('div', {
                        className: 'apex-metrics-grid',
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '20px',
                            maxWidth: '900px',
                            width: '100%',
                            marginTop: '30px',
                            justifyContent: 'space-between'
                        }
                    },
                        // METRIC 1: SPEED / RESPONSE TIME
                        React.createElement('div', {
                            style: {
                                flex: '1 1 260px',
                                background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(20, 20, 30, 0.6))',
                                border: '1px solid rgba(0, 242, 254, 0.25)',
                                borderRadius: '20px',
                                padding: '25px',
                                textAlign: 'center',
                                backdropFilter: 'blur(10px)',
                                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.05)'
                            }
                        },
                            React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '900', color: '#00f2fe', letterSpacing: '-1px', marginBottom: '5px', textShadow: '0 0 15px rgba(0, 242, 254, 0.4)' } }, '< 45ms'),
                            React.createElement('div', { style: { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '8px' } }, 'API Gateway Latency'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: '1.4', margin: '0' } }, 'Ultra-fast data delivery routes monitored via our premium continuous delivery channels.')
                        ),

                        // METRIC 2: UPTIME / RELIABILITY
                        React.createElement('div', {
                            style: {
                                flex: '1 1 260px',
                                background: 'linear-gradient(135deg, rgba(255, 0, 128, 0.05), rgba(20, 20, 30, 0.6))',
                                border: '1px solid rgba(255, 0, 128, 0.25)',
                                borderRadius: '20px',
                                padding: '25px',
                                textAlign: 'center',
                                backdropFilter: 'blur(10px)',
                                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.05)'
                            }
                        },
                            React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '900', color: '#ff0080', letterSpacing: '-1px', marginBottom: '5px', textShadow: '0 0 15px rgba(255, 0, 128, 0.4)' } }, '99.99%'),
                            React.createElement('div', { style: { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '8px' } }, 'Production Operational Uptime'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: '1.4', margin: '0' } }, 'Fail-safe cluster deployments handling heavy infrastructure overhead flawlessly.')
                        ),

                        // METRIC 3: TRAFFIC MONETIZATION / VOLUME
                        React.createElement('div', {
                            style: {
                                flex: '1 1 260px',
                                background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.05), rgba(20, 20, 30, 0.6))',
                                border: '1px solid rgba(255, 140, 0, 0.25)',
                                borderRadius: '20px',
                                padding: '25px',
                                textAlign: 'center',
                                backdropFilter: 'blur(10px)',
                                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.05)'
                            }
                        },
                            React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '900', color: '#ff8c00', letterSpacing: '-1px', marginBottom: '5px', textShadow: '0 0 15px rgba(255, 140, 0, 0.4)' } }, '24M+'),
                            React.createElement('div', { style: { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '8px' } }, 'Monthly Ad Impressions Served'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: '1.4', margin: '0' } }, 'High-yielding monetization units optimized for user retention and scalability.')
                        )
                    )
                )
            )
        );

        // 2️⃣ GENERAL CONTACT FORM PAGE
    } else if (currentPage === 'contact-us-form') {
        const inputStyle = { width: '100%', padding: '14px 18px', margin: '12px 0', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box', backdropFilter: 'blur(5px)' };
        mainElement = React.createElement('main', { className: 'services-page', style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' } },
            React.createElement('button', { className: 'card-btn', style: { marginBottom: '20px', borderColor: 'rgba(255,255,255,0.3)' }, onClick: () => setCurrentPage('contact-us') }, '← Back to Options'),
            React.createElement('div', { style: { display: 'table', margin: '0 auto 20px', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '24px', padding: '12px 32px' } },
                React.createElement('h2', { className: 'section-heading', style: { fontSize: '2.3rem', fontWeight: '800', textAlign: 'center', margin: '0', background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } }, 'Send Us A Message 📩')
            ),
            React.createElement('p', { className: 'services-sub-text', style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '35px', textAlign: 'center', maxWidth: '550px' } }, 'Please fill out the form below. Our support team will get back to you via email shortly.'),
            React.createElement('form', { onSubmit: handleFormSubmit, style: { width: '100%', maxWidth: '520px', background: 'rgba(20, 20, 30, 0.65)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(15px)', boxSizing: 'border-box' } },
                React.createElement('input', { type: 'hidden', name: '_subject', value: 'New Message from Apex Code Contact Form!' }),
                React.createElement('input', { type: 'text', name: 'Name', placeholder: '👤 Your Full Name', required: true, style: inputStyle }),
                React.createElement('input', { type: 'email', name: 'Email', placeholder: '✉️ Your Email Address', required: true, style: inputStyle }),
                React.createElement('textarea', { name: 'Message', placeholder: '💬 Type your message here...', rows: '5', required: true, style: { ...inputStyle, resize: 'none' } }),
                React.createElement('button', { type: 'submit', className: 'card-btn', style: { width: '100%', marginTop: '25px', padding: '14px', fontSize: '18px', fontWeight: '600', background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer' } }, 'Send Message 🚀')
            )
        );

        // 3️⃣ NAYA COMPLAINT FORM PAGE (NEW 💥)
    } else if (currentPage === 'complain-form') {
        const inputStyle = {
            width: '100%', padding: '14px 18px', margin: '12px 0', borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box',
            transition: 'all 0.3s ease', backdropFilter: 'blur(5px)'
        };

        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                style: { marginBottom: '20px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.3)' },
                onClick: () => setCurrentPage('contact-us')
            }, '← Back to Options'),

            // Orange/Red Gradient Complain Heading
            React.createElement('div', {
                style: {
                    display: 'table', margin: '0 auto 20px', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '24px',
                    padding: '12px 32px', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)'
                }
            },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '2.3rem', fontWeight: '800', letterSpacing: '1.5px', textAlign: 'center', margin: '0', display: 'flex', alignItems: 'center', gap: '12px',
                        background: 'linear-gradient(90deg, #ff0080 0%, #ff8c00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 4px 10px rgba(255, 0, 128, 0.3))'
                    }
                }, 'Launch a Complaint 🚨')
            ),

            React.createElement('p', {
                className: 'services-sub-text',
                style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '35px', textAlign: 'center', maxWidth: '550px' }
            }, 'We take your issues seriously. Please state your complaint details clearly below, and our senior desk will review it immediately.'),

            // 🚀 PREMIUM UNIFIED CARD — FORM + IMAGE EK HI GLASS CONTAINER MEIN
            React.createElement('div', {
                style: {
                    position: 'relative',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'stretch',
                    width: '100%',
                    maxWidth: '1000px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                    background: 'linear-gradient(145deg, rgba(35,18,22,0.78), rgba(12,8,10,0.88))',
                    border: '1px solid rgba(255, 0, 128, 0.18)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)'
                }
            },
                // ✨ Ambient glow blobs — red/orange theme
                React.createElement('div', {
                    style: {
                        position: 'absolute', top: '-70px', left: '-70px', width: '200px', height: '200px',
                        background: 'radial-gradient(circle, rgba(255,0,128,0.25), transparent 70%)',
                        filter: 'blur(10px)', pointerEvents: 'none', zIndex: 0
                    }
                }),
                React.createElement('div', {
                    style: {
                        position: 'absolute', bottom: '-80px', right: '-80px', width: '220px', height: '220px',
                        background: 'radial-gradient(circle, rgba(255,140,0,0.22), transparent 70%)',
                        filter: 'blur(15px)', pointerEvents: 'none', zIndex: 0
                    }
                }),

                // 💎 LEFT: FORM
                React.createElement('form', {
                    onSubmit: handleFormSubmit,
                    style: {
                        flex: '1 1 400px',
                        padding: '48px 42px',
                        boxSizing: 'border-box',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    React.createElement('input', { type: 'hidden', name: '_subject', value: 'URGENT: New Complaint Lodged on Apex Code!' }),

                    React.createElement('input', { type: 'text', name: 'Complainant_Name', placeholder: '👤 Your Full Name', required: true, style: inputStyle }),
                    React.createElement('input', { type: 'email', name: 'Complainant_Email', placeholder: '✉️ Your Email Address', required: true, style: inputStyle }),
                    React.createElement('textarea', { name: 'Complaint_Details', placeholder: '⚠️ Describe your complaint/issue in detail...', rows: '6', required: true, style: { ...inputStyle, resize: 'none' } }),

                    React.createElement('button', {
                        type: 'submit',
                        className: 'card-btn',
                        style: {
                            width: '100%', marginTop: '25px', padding: '14px', fontSize: '18px', fontWeight: '600',
                            background: 'linear-gradient(45deg, #ff0080, #ff8c00)', color: '#fff', border: 'none',
                            borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 128, 0.4)'
                        }
                    }, 'Submit Complaint 🚨')
                ),

                // 🎨 RIGHT: IMAGE
                React.createElement('div', {
                    style: {
                        flex: '1 1 380px',
                        minHeight: '420px',
                        position: 'relative',
                        zIndex: 1
                    }
                },
                    React.createElement('img', {
                        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
                        alt: 'Apex Code Complaint Support Illustration',
                        style: {
                            position: 'absolute', inset: 0,
                            width: '100%', height: '100%',
                            objectFit: 'cover',
                            filter: 'brightness(0.8) contrast(1.15) saturate(1.05) sepia(0.15)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(100deg, rgba(20,10,12,0.92) 0%, rgba(20,10,12,0.18) 35%, transparent 60%)'
                        }
                    }),
                    React.createElement('div', {
                        style: {
                            position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
                            background: 'linear-gradient(90deg, #ff0080, #ff8c00)',
                            opacity: 0.6
                        }
                    })
                )
            ) // Unified Card ends here
        );
    } else if (currentPage === 'website-upload-form') {
        const inputStyle = { width: '100%', padding: '14px 18px', margin: '0 0 18px 0', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' };

        mainElement = React.createElement('main', { className: 'services-page', style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' } },
            React.createElement('button', { className: 'card-btn', style: { marginBottom: '20px', borderColor: 'rgba(255,255,255,0.3)' }, onClick: (e) => { e.preventDefault(); setCurrentPage('upload-page'); } }, '← Back to Uploads'),
            React.createElement('h2', { style: { color: '#00f2fe', fontSize: '2rem', marginBottom: '25px', textAlign: 'center' } }, websiteToEdit ? 'Website Edit Karein ✏️' : 'Nayi Website Post Karein 🚀'),

            React.createElement('form', { key: websiteToEdit ? `edit-${websiteToEdit.id}` : 'new-site', onSubmit: handleWebsiteFormSubmit, style: { width: '100%', maxWidth: '500px', background: 'rgba(20, 20, 30, 0.75)', padding: '35px 30px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)' } },
                React.createElement('input', { type: 'text', name: 'name', placeholder: 'Website Name', defaultValue: websiteToEdit ? websiteToEdit.name : '', required: true, style: inputStyle }),
                React.createElement('input', { type: 'text', name: 'price', placeholder: 'Price (e.g. 50,000 PKR)', defaultValue: websiteToEdit ? websiteToEdit.price : '', required: true, style: inputStyle }),
                React.createElement('input', { type: 'url', name: 'imageLink', placeholder: 'Image URL', defaultValue: websiteToEdit ? websiteToEdit.imageLink : '', required: true, style: inputStyle }),
                React.createElement('input', { type: 'url', name: 'siteLink', placeholder: 'Website Live Link', defaultValue: websiteToEdit ? websiteToEdit.siteLink : '', required: true, style: inputStyle }),
                React.createElement('textarea', { name: 'description', placeholder: 'Website Description...', defaultValue: websiteToEdit ? websiteToEdit.description : '', required: true, rows: 5, style: { ...inputStyle, resize: 'vertical' } }),
                React.createElement('button', { type: 'submit', className: 'card-btn', style: { width: '100%', background: 'linear-gradient(45deg, #00f2fe, #00e08c)' } }, websiteToEdit ? 'Update ✅' : 'Post Website 🚀')
            ),

            // Admin List to Edit/Delete
            React.createElement('div', { style: { width: '100%', maxWidth: '500px', marginTop: '30px' } },
                websites.map(site => React.createElement('div', { key: site.id, style: { background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' } },
                    React.createElement('span', { style: { color: '#fff' } }, site.name),
                    React.createElement('div', null,
                        React.createElement('button', { onClick: toEditWebsiteForm(site), style: { marginRight: '10px', background: 'none', color: '#00f2fe', border: 'none', cursor: 'pointer' } }, 'Edit'),
                        React.createElement('button', { onClick: () => handleWebsiteDelete(site.id), style: { background: 'none', color: '#ff3366', border: 'none', cursor: 'pointer' } }, 'Delete')
                    )
                ))
            )
        );
    } else if (currentPage === 'websites-for-sale') {
        // 💡 Helper function to extract numeric price for accurate sorting
        const getNumericPrice = (priceStr) => {
            if (!priceStr) return 0;
            const num = parseFloat(String(priceStr).replace(/[^0-9.]/g, ''));
            return isNaN(num) ? 0 : num;
        };

        // 💡 Sorting Logic Applied Here
        const sortedWebsites = [...websites].sort((a, b) => {
            const priceA = getNumericPrice(a.price);
            const priceB = getNumericPrice(b.price);

            if (sortBy === 'low-to-high') {
                return priceA - priceB;
            } else if (sortBy === 'high-to-low') {
                return priceB - priceA;
            } else if (sortBy === 'oldest') {
                // Sort by ID or index (Oldest items come first)
                return (a.id || 0) - (b.id || 0);
            }
            return 0; // Default sorting (As added by admin)
        });

        mainElement = React.createElement('main', { className: 'services-page' },
            // 1️⃣ 👑 ULTRA-PREMIUM BORDERED HEADING BADGE (Exact Jobs Style)
            React.createElement('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 20px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',
                    width: 'fit-content',
                    maxWidth: '90%',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        fontSize: 'clamp(1.4rem, 5vw, 2.3rem)',
                        fontWeight: '800',
                        letterSpacing: '0.5px',
                        textAlign: 'center',
                        margin: '0',
                        whiteSpace: 'nowrap',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Websites For Sale 🌐')
            ),

            // 2️⃣ RELATED DESCRIPTION LINE
            React.createElement('p', {
                style: {
                    color: 'rgba(255, 255, 255, 0.65)',
                    fontSize: '0.95rem',
                    textAlign: 'center',
                    marginBottom: '20px',
                    maxWidth: '500px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: '1.6'
                }
            }, 'Buy ready-made premium templates and live web projects from here.'),

            // 2.5️⃣ PRICE & FILTER DROPDOWN CONTAINER (Centered Below Description)
            React.createElement('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '40px'
                }
            },
                React.createElement('select', {
                    value: sortBy || 'default',
                    onChange: (e) => setSortBy && setSortBy(e.target.value),
                    style: {
                        background: 'rgba(11, 13, 20, 0.85) url("data:image/svg+xml;utf8,<svg fill=\'%2300f2fe\' height=\'24\' viewBox=\'0 0 24 24\' width=\'24\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M7 10l5 5 5-5z\'/></svg>") no-repeat right 14px center',
                        color: '#00f2fe',
                        border: '1px solid rgba(0, 242, 254, 0.4)',
                        borderRadius: '16px',
                        padding: '12px 45px 12px 20px',
                        fontSize: '0.95rem',
                        fontWeight: '700',
                        letterSpacing: '0.5px',
                        cursor: 'pointer',
                        outline: 'none',
                        boxShadow: '0 0 20px rgba(0, 242, 254, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(15px)',
                        WebkitBackdropFilter: 'blur(15px)',
                        appearance: 'none',
                        WebkitAppearance: 'none',
                        MozAppearance: 'none',
                        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
                    },
                    onMouseEnter: (e) => {
                        e.target.style.borderColor = 'rgba(255, 0, 128, 0.6)';
                        e.target.style.color = '#ffffff';
                        e.target.style.boxShadow = '0 0 25px rgba(255, 0, 128, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)';
                        e.target.style.transform = 'translateY(-2px)';
                    },
                    onMouseLeave: (e) => {
                        e.target.style.borderColor = 'rgba(0, 242, 254, 0.4)';
                        e.target.style.color = '#00f2fe';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 242, 254, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
                        e.target.style.transform = 'translateY(0)';
                    }
                },
                    React.createElement('option', { value: 'default', style: { background: '#0b0d14', color: '#ffffff', fontWeight: '600' } }, '⚡ Sort By: Default'),
                    React.createElement('option', { value: 'low-to-high', style: { background: '#0b0d14', color: '#ffffff', fontWeight: '600' } }, '💎 Price: Low to High'),
                    React.createElement('option', { value: 'high-to-low', style: { background: '#0b0d14', color: '#ffffff', fontWeight: '600' } }, '🔥 Price: High to Low'),
                    React.createElement('option', { value: 'oldest', style: { background: '#0b0d14', color: '#ffffff', fontWeight: '600' } }, '👑 Date: Oldest First')
                )
            ),

            // 3️⃣ WEBSITES GRID CONTAINER (3 Cards Per Line Responsive Architecture)
            websites.length === 0 ? React.createElement('p', {
                style: { color: 'rgba(255,255,255,0.5)', fontSize: '1rem', textAlign: 'center' }
            }, 'No websites are currently available for sale. Please check back later!') :

                React.createElement('div', {
                    style: {
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '20px',                  // Balanced gap between cards
                        width: '100%',
                        maxWidth: '1200px',           // Expanded max-width to allow 3 cards side-by-side
                        margin: '0 auto'
                    }
                },
                    sortedWebsites.map(web => {
                        // 🔥 PURE ADMIN LINK EXTRACTION
                        const adminImgSrc = web.imageLink || web.image || web.imageUrl;

                        return React.createElement('div', {
    key: web.id,
    className: 'card',
    style: {
        position: 'relative',
        background: 'linear-gradient(165deg, #141829 0%, #0b0e18 52%, #070910 100%)',
        borderRadius: '32px',
        padding: '26px 26px 28px 26px',
        boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)',
        textAlign: 'left',
        fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",

        // 💡 3 CARDS PER ROW LUXURY FLEX LOGIC
        flex: '1 1 calc(33.333% - 28px)',
        maxWidth: '410px',
        minWidth: '290px',
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '22px',
        overflow: 'hidden',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    },
    onMouseEnter: (e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 40px 85px -12px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(0, 242, 254, 0.42), 0 0 45px rgba(0, 242, 254, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.25)';
    },
    onMouseLeave: (e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 30px 70px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)';
    }
},
    // 🌌 SUBTLE LUXURY MESH GRID OVERLAY
    React.createElement('div', {
        style: {
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 75%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 75%)',
            pointerEvents: 'none',
            zIndex: 0
        }
    }),

    // ✨ AMBIENT CYAN LIGHT AURA (TOP-RIGHT)
    React.createElement('div', {
        style: {
            position: 'absolute',
            top: '-70px',
            right: '-70px',
            width: '210px',
            height: '210px',
            background: 'radial-gradient(circle, rgba(0, 242, 254, 0.15) 0%, transparent 68%)',
            pointerEvents: 'none',
            zIndex: 0
        }
    }),

    // ✨ AMBIENT MAGENTA LIGHT AURA (BOTTOM-LEFT)
    React.createElement('div', {
        style: {
            position: 'absolute',
            bottom: '-80px',
            left: '-60px',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(255, 0, 127, 0.12) 0%, transparent 68%)',
            pointerEvents: 'none',
            zIndex: 0
        }
    }),

    // 🌟 TOP PRISMATIC ACCENT BAR
    React.createElement('div', {
        style: {
            position: 'absolute',
            top: 0,
            left: '10%',
            right: '10%',
            height: '3px',
            borderRadius: '0 0 8px 8px',
            background: 'linear-gradient(90deg, transparent 0%, #00f2fe 30%, #a855f7 55%, #ff007f 80%, transparent 100%)',
            boxShadow: '0 2px 18px rgba(0, 242, 254, 0.65)',
            zIndex: 2
        }
    }),

    // 📸 CINEMA-FRAME IMAGE SHOWCASE BLOCK
    React.createElement('div', {
        style: {
            width: '100%',
            height: '185px',
            borderRadius: '22px',
            overflow: 'hidden',
            background: 'linear-gradient(145deg, #161b2e 0%, #0d101d 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 14px 30px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            position: 'relative',
            zIndex: 1
        }
    },
        adminImgSrc && React.createElement('img', {
            src: adminImgSrc,
            alt: web.name,
            style: {
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.5s ease'
            }
        }),

        // Subtle Bottom Vignette Overlay on Image for Depth
        React.createElement('div', {
            style: {
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(7, 9, 16, 0.18) 0%, transparent 45%, rgba(7, 9, 16, 0.55) 100%)',
                pointerEvents: 'none'
            }
        }),

        // Floating Frosted-Obsidian Status Badge (Always readable on any image)
        React.createElement('div', {
            style: {
                position: 'absolute',
                top: '12px',
                right: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: 'rgba(11, 14, 24, 0.78)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 0, 127, 0.45)',
                padding: '6px 13px',
                borderRadius: '999px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.5)'
            }
        },
            React.createElement('span', {
                style: {
                    width: '7px',
                    height: '7px',
                    backgroundColor: '#ff2a9d',
                    borderRadius: '50%',
                    boxShadow: '0 0 10px #ff007f',
                    flexShrink: 0
                }
            }),
            React.createElement('span', {
                style: {
                    color: '#ff70b8',
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    letterSpacing: '0.13em',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                    whiteSpace: 'nowrap'
                }
            }, 'FOR SALE')
        )
    ),

    // 📝 EDITORIAL TYPOGRAPHY & PRICE BLOCK
    React.createElement('div', {
        style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            position: 'relative',
            zIndex: 1
        }
    },
        // Category Micro-Label & Crisp Title
        React.createElement('div', {
            style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
            }
        },
            React.createElement('span', {
                style: {
                    color: '#64748b',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    lineHeight: '1.2'
                }
            }, 'PREMIUM DIGITAL ASSET'),

            React.createElement('h3', {
                style: {
                    color: '#f8fafc',
                    fontSize: 'clamp(1.32rem, 4vw, 1.58rem)',
                    fontWeight: '800',
                    margin: '0',
                    lineHeight: '1.26',
                    letterSpacing: '-0.025em',
                    wordBreak: 'break-word',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                }
            }, web.name)
        ),

        // Luxury Price Showcase Box
        React.createElement('div', {
            style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%)',
                border: '1px solid rgba(0, 242, 254, 0.2)',
                padding: '12px 16px',
                borderRadius: '18px',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)'
            }
        },
            React.createElement('div', {
                style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px'
                }
            },
                React.createElement('span', {
                    style: {
                        color: '#94a3b8',
                        fontSize: '0.67rem',
                        fontWeight: '700',
                        letterSpacing: '0.13em',
                        textTransform: 'uppercase',
                        lineHeight: '1'
                    }
                }, 'ASKING PRICE'),

                React.createElement('span', {
                    key: 'price-val',
                    style: {
                        color: '#00f2fe',
                        fontSize: 'clamp(1.02rem, 3.4vw, 1.16rem)',
                        fontWeight: '800',
                        letterSpacing: '-0.01em',
                        lineHeight: '1.3'
                    }
                }, web.price || 'Negotiable')
            ),

            React.createElement('div', {
                style: {
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    background: 'rgba(0, 242, 254, 0.1)',
                    border: '1px solid rgba(0, 242, 254, 0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.05rem',
                    flexShrink: 0
                }
            }, '🌐')
        )
    ),

    // 🛠️ LUXURY ACTION BAR
    React.createElement('div', {
        style: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            width: '100%',
            marginTop: '2px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.07)',
            position: 'relative',
            zIndex: 1
        }
    },
        // Left Button: Frosted Glass Details
        React.createElement('button', {
            onClick: () => setSelectedWebsiteDesc(web),
            style: {
                flex: '1 1 115px',
                padding: '14px 12px',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.035)',
                color: '#e2e8f0',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                fontSize: '0.88rem',
                fontWeight: '700',
                letterSpacing: '0.02em',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
            },
            onMouseEnter: (e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.09)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)';
                e.currentTarget.style.color = '#ffffff';
            },
            onMouseLeave: (e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.035)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.color = '#e2e8f0';
            }
        }, 'Details'),

        // Right Button: Prismatic Buy Now
        React.createElement('button', {
            onClick: toWebsiteOrderForm(web),
            style: {
                flex: '1.35 1 135px',
                padding: '14px 16px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #00f2fe 0%, #3b82f6 50%, #ff007f 100%)',
                color: '#ffffff',
                border: 'none',
                fontSize: '0.9rem',
                fontWeight: '800',
                letterSpacing: '0.03em',
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(0, 242, 254, 0.25), 0 4px 15px rgba(255, 0, 127, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.35)',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
            },
            onMouseEnter: (e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 14px 32px rgba(0, 242, 254, 0.42), 0 6px 20px rgba(255, 0, 127, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.5)';
            },
            onMouseLeave: (e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 242, 254, 0.25), 0 4px 15px rgba(255, 0, 127, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.35)';
            }
        }, 'Buy Now')
    )
);
                    }),
                    renderSaleDetailsBlocks()
                ),

            // 5️⃣ DETAILS DESCRIPTION MODAL
            selectedWebsiteDesc ? (() => {
                const adminModalImgSrc = selectedWebsiteDesc.imageLink || selectedWebsiteDesc.image || selectedWebsiteDesc.imageUrl;
                return React.createElement('div', {
                    onClick: () => setSelectedWebsiteDesc(null),
                    style: {
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(5px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 9999, padding: '20px', boxSizing: 'border-box'
                    }
                },
                    React.createElement('div', {
                        onClick: (e) => e.stopPropagation(),
                        style: {
                            background: 'rgba(20, 20, 30, 0.95)', border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '24px', padding: '35px 30px', maxWidth: '450px', width: '100%',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)', position: 'relative'
                        }
                    },
                        React.createElement('button', {
                            onClick: () => setSelectedWebsiteDesc(null),
                            style: { position: 'absolute', top: '14px', right: '18px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '1.4rem', cursor: 'pointer' }
                        }, '✕'),

                        // MODAL LARGE PREVIEW IMAGE
                        adminModalImgSrc && React.createElement('img', {
                            src: adminModalImgSrc,
                            alt: selectedWebsiteDesc.name,
                            style: {
                                width: '100%',
                                height: '200px',
                                objectFit: 'cover',
                                borderRadius: '16px',
                                marginBottom: '20px',
                                border: '1px solid rgba(255, 255, 255, 0.1)'
                            }
                        }),

                        React.createElement('h3', { style: { color: '#00f2fe', fontSize: '1.4rem', fontWeight: '700', marginBottom: '6px' } }, selectedWebsiteDesc.name),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '18px' } }, `Price: ${selectedWebsiteDesc.price || 'Negotiable'}`),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: '1.7', whiteSpace: 'pre-wrap' } }, selectedWebsiteDesc.description),

                        // Live Link Preview Button
                        selectedWebsiteDesc.siteLink && React.createElement('a', {
                            href: selectedWebsiteDesc.siteLink, target: '_blank', rel: 'noopener noreferrer',
                            style: { display: 'block', width: '100%', textAlign: 'center', marginTop: '20px', textDecoration: 'none', color: '#ff0080', fontWeight: '700', fontSize: '0.9rem' }
                        }, '🔗 View Live Demo Website')
                    )
                );
            })() : null
        );
    } else if (currentPage === 'website-order-form' && selectedWebsiteForOrder) {

        // 📩 FORM SUBMIT LOGIC (Email Bhejne Ka Code)
        const handleApplySubmit = (e) => {
            e.preventDefault();
            const form = e.target;
            const fd = new FormData(form);
            const btn = form.querySelector('button[type="submit"]');

            if (btn) {
                btn.innerText = 'Submitting... ⏳';
                btn.disabled = true;
            }

            fetch('https://formspree.io/f/mqeoolep', {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    _subject: 'New Job Application: ' + selectedJobForApply.title,
                    Job_Title: selectedJobForApply.title,
                    Job_Salary: selectedJobForApply.salary || 'N/A',
                    Applicant_Name: fd.get('name'),
                    Email: fd.get('email'),
                    Phone: fd.get('phone'),
                    Address: fd.get('address'),
                    Experience: fd.get('experience')
                })
            })
                .then(() => {
                    form.reset();
                    setCurrentPage('thank-you');
                })
                .catch(() => {
                    form.reset();
                    setCurrentPage('thank-you');
                });
        };

        // 💎 PREMIUM DARK GLASSMORPHISM INPUT STYLE
        const inputStyle = {
            width: '100%', padding: '14px 18px', margin: '12px 0',
            borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.05)', color: '#fff',
            fontSize: '16px', outline: 'none', boxSizing: 'border-box',
            transition: 'all 0.3s ease', backdropFilter: 'blur(5px)'
        };

        // 🎨 UI RENDER
        mainElement = React.createElement('main', {
            className: 'services-page',
            style: { padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }
        },
            // Back Button
            React.createElement('button', {
                className: 'card-btn',
                style: { marginBottom: '30px', alignSelf: 'center', borderColor: 'rgba(255,255,255,0.3)' },
                onClick: () => setCurrentPage('websites-for-sale')
            }, '← Back to Market'),

            // 👑 PREMIUM HEADING BADGE
            React.createElement('div', {
                style: {
                    display: 'flex',                             // 'table' se 'flex' kiya takay small devices par shrink ho sake
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 20px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
                    backdropFilter: 'blur(15px)',
                    WebkitBackdropFilter: 'blur(15px)',          // Safari support secure karne ke liye webkit overlay
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px',
                    padding: '12px 24px',                        // Side padding mobile frame ke hissab se optimize ki
                    width: 'fit-content',
                    maxWidth: '90%',                             // Element hamesha responsive screen layout ke andar fit rahega
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)',
                    boxSizing: 'border-box'
                }
            },
                React.createElement('h2', {
                    style: {
                        fontSize: 'clamp(1.35rem, 5vw, 2.2rem)', // Viewport scaling lagayi takay mobile par text adjust ho jaye
                        fontWeight: '800',
                        textAlign: 'center',
                        margin: '0',
                        whiteSpace: 'nowrap',                    // Kisi bhi mobile device par text break hokar wrap nahi hoga
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.3))'
                    }
                }, 'Secure Your Purchase 🛒')                    // Broken encoding template ko original shopping cart emoji se replace kiya
            ),

            // Order Highlight Text
            React.createElement('p', {
                style: { color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '35px', textAlign: 'center' }
            }, 'You are about to order: ', React.createElement('strong', { style: { color: '#00f2fe', fontSize: '1.2rem' } }, selectedWebsiteForOrder.name)),

            // 💎 GLASSMORPHISM FORM CONTAINER
            React.createElement('form', {
                onSubmit: handleSiteOrderSubmit,
                style: {
                    width: '100%', maxWidth: '520px', background: 'rgba(20, 20, 30, 0.65)', padding: '40px',
                    borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(15px)', boxSizing: 'border-box'
                }
            },
                // Inputs
                React.createElement('input', { type: 'text', name: 'name', placeholder: '👤 Full Name', required: true, style: inputStyle }),
                React.createElement('input', { type: 'email', name: 'email', placeholder: '✉️ Email Address', required: true, style: inputStyle }),
                React.createElement('input', { type: 'tel', name: 'phone', placeholder: '📞 WhatsApp / Phone Number', required: true, style: inputStyle }),
                React.createElement('input', { type: 'text', name: 'country', placeholder: '🌍 Your Country', required: true, style: inputStyle }),

                // Submit Button
                React.createElement('button', {
                    type: 'submit',
                    className: 'card-btn',
                    style: {
                        width: '100%', marginTop: '25px', padding: '14px', fontSize: '18px', fontWeight: '700',
                        background: 'linear-gradient(45deg, #00f2fe, #ff0080)', color: '#fff', border: 'none',
                        borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 128, 0.35)'
                    }
                }, 'Confirm Order 🚀')
            )
        );
    } else if (currentPage === 'about-us') {
        // 🌌 Premium Core Section Style (Sophisticated Glassmorphism)
        const sectionStyle = {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '35px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            position: 'relative',
            overflow: 'hidden'
        };

        // ⚡ Glowing accent lines for that extra premium touch
        const glowLineStyle = (color) => ({
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`
        });

        mainElement = React.createElement('main', {
            className: 'about-page',
            style: { padding: '80px 24px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'system-ui, -apple-system, sans-serif' }
        },

            // 🚀 HEADER SECTION (Stunning Typography & Gradient)
            React.createElement('div', { style: { textAlign: 'center', marginBottom: '60px', position: 'relative' } },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '3rem',
                        fontWeight: '850',
                        letterSpacing: '1.5px',
                        textAlign: 'center',
                        margin: '0 auto',
                        display: 'inline-block',
                        padding: '12px 35px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '20px',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.05)',
                        filter: 'drop-shadow(0 4px 12px rgba(0, 242, 254, 0.25))',
                        lineHeight: '1.2',
                        backdropFilter: 'blur(4px)',
                        boxShadow: 'inset 0 0 12px rgba(255, 255, 255, 0.02)'
                    }
                }, 'About Apex Code'),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', fontSize: '1.25rem', marginTop: '15px', fontWeight: '400', maxWidth: '600px', margin: '15px auto 0' } },
                    'Innovating Digital Landscapes, Engineering Excellence.'
                )
            ),

            // 🛡️ WHO WE ARE SECTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.75rem', fontWeight: '700', margin: 0 } }, 'Who We Are')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Welcome to Apex Code, an active digital service agency dedicated to pioneering high-end web development, premium WordPress design, and strategic SEO architectures. We are a technical collective of software engineers, creative designers, and growth optimization specialists who translate complex business logic into lightning-fast, production-ready web experiences. We build enterprise-grade systems that seamlessly scale on modern deployment frameworks like Vercel and Render, bridging rich front-end user layers with secure back-end cluster structures connected to systems like MongoDB Atlas. Our goal is to replace bulky architectures with clean, sustainable, and highly interactive digital networks.'
                )
            ),

            // 🎯 VISION & MISSION SECTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.75rem', fontWeight: '700', margin: 0 } }, 'Our Vision & Mission')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Our mission is absolute: to bridge the gap between heavy, complex back-end architectures and fluid, conversion-optimized user experiences. We believe a website shouldn’t just look premium—it must function as a high-converting business asset that minimizes latencies down to microseconds. Through systematic engineering cycles, clean-code rules, and progressive rendering paradigms, we completely eliminate technical debt and layout shifts. Our ultimate vision is to empower digital platforms with scalable full-stack layers that allow brands, e-commerce stores, and technical web apps to sustain continuous market growth.'
                )
            ),

            // ⚙️ TECHNICAL STACK & ARCHITECTURE SECTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.75rem', fontWeight: '700', margin: 0 } }, 'Core Engineering & Cloud Deployment')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'At Apex Code, we maintain zero compromises on technical quality. On the client side, we engineer modular interfaces utilizing component-driven ecosystems, unified reactive states, and responsive modern layouts for absolute cross-device fluid interaction. For corporate configurations and business nodes, we leverage deep custom WordPress engineering, completely rewriting theme file hierarchies, striping away heavy script bloat, and hooking into custom database routines. By routing assets across serverless infrastructures and secure API networks, we achieve ultra-short response cycles that ensure unmatched operational efficiency.'
                )
            ),

            // 💰 MONETIZATION & TECHNICAL SEO FRAMEWORK SECTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.75rem', fontWeight: '700', margin: 0 } }, 'Web Monetization & Technical SEO Framework')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'A premium website must achieve supreme search dominance while unlocking absolute commercial viability. We integrate technical on-page and programmatic SEO frameworks into the core architecture of every platform, compiling structured JSON-LD schemas and fine-tuning Core Web Vitals to guarantee 100% indexability on search engines. Additionally, we possess specialized expertise in optimizing high-yield monetization structures, embedding clean ad unit platforms like Adsterra, Advertica, and Monetag. We safely deploy ad delivery loops and user tracking metrics without degrading layout stability, causing script blocks, or interrupting user interfaces.'
                )
            ),
React.createElement('div', { style: sectionStyle },
    React.createElement('div', { style: glowLineStyle('#00d2ff') }),
    
    // Heading Section
    React.createElement('div', { 
        style: { 
            display: 'flex', 
            gap: '12px', 
            alignItems: 'center', 
            marginBottom: '25px',
            flexWrap: 'wrap'
        } 
    },
        React.createElement('span', { style: { color: '#00d2ff', fontSize: '1.5rem' } }, '✦'),
        React.createElement('h3', { 
            style: { 
                color: '#ffffff', 
                fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', 
                fontWeight: '700', 
                margin: 0,
                lineHeight: '1.3'
            } 
        }, 'Strategic Alliance: Apex Code × Zarvix Digital')
    ),

    // Dual Brand Showcase (Premium & Fully Mobile Responsive)
    React.createElement('div', { 
    style: { 
        display: 'flex', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        gap: 'clamp(8px, 2.5vw, 35px)', 
        margin: '30px 0',
        padding: 'clamp(16px, 4vw, 30px) clamp(10px, 3vw, 25px)',
        background: 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(0,210,255,0.03) 100%)',
        borderRadius: '20px',
        border: '1px solid rgba(0, 210, 255, 0.18)',
        flexWrap: 'nowrap',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)'
    } 
},
    // Brand 1: Apex Code
    React.createElement('div', { 
        style: { 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center',
            flex: '1 1 0',
            minWidth: 0
        } 
    },
        React.createElement('img', { 
            src: 'header.jpeg',
            alt: 'Apex Code - Software Engineering & Web Development',
            style: { 
                width: 'clamp(72px, 21vw, 135px)', 
                height: 'clamp(72px, 21vw, 135px)', 
                aspectRatio: '1 / 1',
                flexShrink: 0,
                borderRadius: '50%', 
                objectFit: 'cover',
                border: '2px solid #00d2ff',
                boxShadow: '0 0 22px rgba(0, 210, 255, 0.45)',
                marginBottom: '10px'
            } 
        }),
        React.createElement('span', { 
            style: { 
                color: '#ffffff', 
                fontWeight: '700', 
                fontSize: 'clamp(0.82rem, 2.8vw, 1.15rem)',
                letterSpacing: '0.4px',
                lineHeight: '1.2'
            } 
        }, 'APEX CODE'),
        React.createElement('span', { 
            style: { 
                color: '#00d2ff', 
                fontSize: 'clamp(0.68rem, 2.2vw, 0.85rem)',
                marginTop: '4px',
                lineHeight: '1.2'
            } 
        }, 'Software Engineering')
    ),

    // Partnership Connector Badge
    React.createElement('div', { 
        style: { 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: 'clamp(28px, 7vw, 46px)',
            height: 'clamp(28px, 7vw, 46px)',
            borderRadius: '50%',
            background: 'rgba(0, 210, 255, 0.12)',
            border: '1px solid rgba(0, 210, 255, 0.4)',
            color: '#00d2ff', 
            fontSize: 'clamp(0.9rem, 2.8vw, 1.4rem)', 
            fontWeight: '700',
            boxShadow: '0 0 15px rgba(0, 210, 255, 0.25)'
        } 
    }, '✕'),

    // Brand 2: Zarvix Digital
    React.createElement('div', { 
        style: { 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center',
            flex: '1 1 0',
            minWidth: 0
        } 
    },
        React.createElement('img', { 
            src: 'zarvix.jpeg',
            alt: 'Zarvix Digital - Where Innovation Meets Results',
            style: { 
                width: 'clamp(72px, 21vw, 135px)', 
                height: 'clamp(72px, 21vw, 135px)', 
                aspectRatio: '1 / 1',
                flexShrink: 0,
                borderRadius: '50%', 
                objectFit: 'cover',
                border: '2px solid #3b82f6',
                boxShadow: '0 0 22px rgba(59, 130, 246, 0.45)',
                marginBottom: '10px'
            } 
        }),
        React.createElement('span', { 
            style: { 
                color: '#ffffff', 
                fontWeight: '700', 
                fontSize: 'clamp(0.82rem, 2.8vw, 1.15rem)',
                letterSpacing: '0.4px',
                lineHeight: '1.2'
            } 
        }, 'ZARVIX DIGITAL'),
        React.createElement('span', { 
            style: { 
                color: '#60a5fa', 
                fontSize: 'clamp(0.68rem, 2.2vw, 0.85rem)',
                marginTop: '4px',
                lineHeight: '1.2'
            } 
        }, 'Software Engineering')
    )
),

    // Partnership Description Paragraph
    React.createElement('p', { 
        style: { 
            color: 'rgba(255,255,255,0.8)', 
            lineHeight: '1.85', 
            fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', 
            fontWeight: '300',
            margin: 0
        } 
    },
        'Apex Code and Zarvix Digital operate in a dedicated strategic partnership to deliver complete, enterprise-grade digital ecosystems under one unified vision. Combining Apex Code’s mastery in custom software engineering, high-performance web architecture, and scalable e-commerce development with Zarvix Digital’s results-driven digital strategy, brand innovation, and growth solutions, our alliance transforms ambitious ideas into market-leading digital products. Together, we engineer seamless, future-ready platforms designed for maximum reliability, aesthetic excellence, and measurable business success.'
    )
),
            // 📊 PREMIUM STATS GRID
            React.createElement('div', {
                style: {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '25px',
                    textAlign: 'center',
                    marginBottom: '50px',
                    marginTop: '40px'
                }
            },
                // Stat 1
                React.createElement('div', { style: { ...sectionStyle, padding: '35px 20px', marginBottom: 0 } },
                    React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '850', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' } }, '100%'),
                    React.createElement('h4', { style: { color: '#ffffff', fontSize: '1.1rem', fontWeight: '600', margin: '0 0 5px 0', letterSpacing: '0.5px' } }, 'Client Satisfaction'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.4)', margin: '0', fontSize: '0.9rem' } }, 'Delivering flawless execution')
                ),
                // Stat 2
                React.createElement('div', { style: { ...sectionStyle, padding: '35px 20px', marginBottom: 0 } },
                    React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '850', background: 'linear-gradient(135deg, #38ef7d, #11998e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' } }, 'SEO+'),
                    React.createElement('h4', { style: { color: '#ffffff', fontSize: '1.1rem', fontWeight: '600', margin: '0 0 5px 0', letterSpacing: '0.5px' } }, 'Optimized Structure'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.4)', margin: '0', fontSize: '0.9rem' } }, 'Built for search visibility')
                ),
                // Stat 3
                React.createElement('div', { style: { ...sectionStyle, padding: '35px 20px', marginBottom: 0 } },
                    React.createElement('div', { style: { fontSize: '2.5rem', fontWeight: '850', background: 'linear-gradient(135deg, #ff0080, #ff8c00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' } }, '24/7'),
                    React.createElement('h4', { style: { color: '#ffffff', fontSize: '1.1rem', fontWeight: '600', margin: '0 0 5px 0', letterSpacing: '0.5px' } }, 'Dedicated Support'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.4)', margin: '0', fontSize: '0.9rem' } }, 'Always here for your scaling needs')
                )
            )
        );
    } else if (currentPage === 'privacy-policy') {
        // 🌌 Premium Core Section Style (Sophisticated Glassmorphism matching About page)
        const sectionStyle = {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '35px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            position: 'relative',
            overflow: 'hidden'
        };

        // ⚡ Glowing accent lines for neon aesthetic matching About page
        const glowLineStyle = (color) => ({
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`
        });

        mainElement = React.createElement('main', {
            className: 'privacy-page',
            style: { padding: '80px 24px', maxWidth: '900px', margin: '0 auto', fontFamily: 'system-ui, -apple-system, sans-serif' }
        },

            // 🚀 HEADER SECTION (Stunning Pill-Shaped Glowing Border & Gradient)
            React.createElement('div', { style: { textAlign: 'center', marginBottom: '60px', position: 'relative' } },
                React.createElement('h2', {
                    className: 'section-heading',
                    style: {
                        fontSize: '3rem',
                        fontWeight: '850',
                        letterSpacing: '1.5px',
                        textAlign: 'center',
                        margin: '0 auto',
                        display: 'inline-block',
                        padding: '12px 35px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '20px',
                        background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.05)',
                        filter: 'drop-shadow(0 4px 12px rgba(0, 242, 254, 0.25))',
                        lineHeight: '1.2',
                        backdropFilter: 'blur(4px)',
                        boxShadow: 'inset 0 0 12px rgba(255, 255, 255, 0.02)'
                    }
                }, 'Privacy Policy'),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem', marginTop: '20px', fontWeight: '500' } }, 'Last Updated: June 2026')
            ),

            // 🛡️ 1. INFORMATION WE COLLECT
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '1. Information We Collect')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'At Apex Code, accessible from our platform, one of our main priorities is the privacy of our visitors. When you request a service, contact us via email, fill out a form (such as ordering websites listed for sale), submit a job application, or communicate with us through any channel, we may collect personal information including your full name, email address, phone/WhatsApp number, country of residence, project details, and payment information. All payment transactions are processed securely through third-party payment gateways.'
                )
            ),

            // 🎯 2. HOW WE USE YOUR INFORMATION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '2. How We Use Your Information')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We utilize the collected information strictly to process your business inquiries, fulfill custom website development and design orders, process job applications, enhance user experience, and communicate updates or support regarding your purchases. We do not sell, rent, or distribute your credentials to third-party marketing networks. Your data is used solely for the purpose of delivering our services to you.'
                )
            ),

            // 💳 3. PAYMENT TERMS & PROJECT POLICY (NEW SECTION)
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#eab308') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#eab308', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '3. Payment Terms & Project Policy')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We require a 50% advance payment before starting any project. The remaining 50% is due upon project completion and before final delivery. All payments are non-refundable once the project work has commenced. We do not store your payment information on our servers.'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px' } },
                    'Important Notice: Apex Code is not responsible for any website crashes, technical failures, data loss, or security breaches that occur 6 months after project completion and final delivery. After this 6-month period, the client assumes full responsibility for website maintenance, security updates, plugin updates, backups, and all technical support. We offer separate maintenance and support packages that can be purchased to extend coverage beyond the 6-month period.'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px' } },
                    'All website-for-sale purchases are final and binding. We highly recommend reviewing live previews and templates thoroughly before making a purchase. Custom development revisions are subject to the initial written scope agreed upon at project start.'
                )
            ),

            // 🌐 4. THIRD-PARTY SERVICES & AD NETWORKS
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '4. Third-Party Services & Ad Networks')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Our platform may utilize integrated third-party analytics (such as Google Analytics) and ad-monetization publisher networks (including AdSense, Adsterra, and Monetag) to serve premium advertisements. These networks may track anonymized user visits, collect anonymous usage data, or deploy web cookies to optimize target delivery. Please refer to their respective individual privacy policies for full terms on their data collection and usage practices.'
                )
            ),

            // 🔐 5. DATA PROTECTION & SECURITY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '5. Data Protection & Security')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We implement robust digital security measures to maintain the absolute confidentiality of your order forms and payment verification queries submitted across our secure networks. This includes SSL encryption for data transmission, limited access to personal data, regular security audits, and compliance with data protection regulations. However, please note that no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.'
                )
            ),

            // 📋 6. DATA RETENTION & YOUR RIGHTS
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '6. Data Retention & Your Rights')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We retain your personal information only for as long as necessary to fulfill the purposes outlined in this privacy policy, unless a longer retention period is required by law. You have the right to access, correct, or request deletion of your personal information at any time. You may also withdraw consent for data processing or object to the processing of your personal information. To exercise any of these rights, please contact us at book.apexcode@gmail.com.'
                )
            ),

            // 🍪 7. COOKIES & CHILDREN'S PRIVACY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '7. Cookies & Children\'s Privacy')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Our website may use cookies to enhance your browsing experience. You can control cookie preferences through your browser settings. Please note that disabling cookies may affect certain features of our website. Our services are not intended for individuals under the age of 13, and we do not knowingly collect personal information from children under 13 years of age.'
                )
            ),

            // 📞 8. CONTACT US & POLICY UPDATES
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '8. Contact Us & Policy Updates')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We reserve the right to update this privacy policy at any time. We will notify you of any changes by posting the new policy on this page with an updated "Last Updated" date. If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us at:'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.9)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '500', marginTop: '15px' } },
                    '📧 Email: book.apexcode@gmail.com'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px', fontStyle: 'italic' } },
                    'By using our services, you acknowledge that you have read, understood, and agree to this Privacy Policy and our Terms & Conditions.'
                )
            )

        );
    } else if (currentPage === 'terms-conditions') {
        // 🌌 Premium Core Section Style (Sophisticated Glassmorphism)
        const sectionStyle = {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '35px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            position: 'relative',
            overflow: 'hidden'
        };

        // ⚡ Glowing accent lines for neon aesthetic matching other premium pages
        const glowLineStyle = (color) => ({
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`
        });

        mainElement = React.createElement('main', {
            className: 'terms-page',
            style: { padding: '80px 24px', maxWidth: '900px', margin: '0 auto', fontFamily: 'system-ui, -apple-system, sans-serif' }
        },

            // 🚀 HEADER SECTION (Stunning Pill-Shaped Glowing Border & Gradient)
            React.createElement('div', { style: { textAlign: 'center', marginBottom: '60px', position: 'relative' } },

                React.createElement('div', {
                    style: {
                        display: 'inline-block',
                        padding: '12px 35px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '20px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        boxShadow: 'inset 0 0 12px rgba(255, 255, 255, 0.02), 0 8px 32px rgba(0, 0, 0, 0.3)',
                        margin: '0 auto',
                        filter: 'drop-shadow(0 4px 12px rgba(255, 0, 128, 0.15))'
                    }
                },
                    React.createElement('h2', {
                        className: 'section-heading',
                        style: {
                            fontSize: '3rem',
                            fontWeight: '850',
                            letterSpacing: '1.5px',
                            margin: '0',
                            padding: '0',
                            background: 'linear-gradient(90deg, #FF0080 0%, #00F2FE 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            display: 'block',
                            lineHeight: '1.2'
                        }
                    }, 'Terms & Conditions')
                ),

                React.createElement('p', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem', marginTop: '20px', fontWeight: '500' } }, 'Last Updated: June 2026')
            ),

            // 📜 1. INTRODUCTION & AGREEMENT
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '1. Introduction & Agreement')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'By accessing, browsing, or placing orders via Apex Code, you acknowledge and agree to comply fully with these standard Terms and Conditions. If you disagree with any part of these terms, please halt usage of our services immediately. These terms constitute a legally binding agreement between you ("Client," "User," "You") and Apex Code ("Company," "We," "Us," "Our").'
                )
            ),

            // 🛠️ 2. SERVICES WE PROVIDE
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '2. Services We Provide')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Apex Code offers the following services: Custom Code-Based Website Development using modern frameworks like React, Python/Flask, and other technologies; WordPress Website Development with custom theme configuration and plugin integration; SEO Optimization including on-page optimization, technical SEO audits, keyword strategy, and structured data implementation; Ad Monetization Setup integrating AdSense, Adsterra, Monetag, and other ad networks; Website for Sale including ready-made premium templates and websites; and Job Postings for recruitment and career opportunities.'
                )
            ),

            // 💳 3. PAYMENT TERMS & PROJECT POLICY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#eab308') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#eab308', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '3. Payment Terms & Project Policy')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We require a 50% advance payment before starting any project. The remaining 50% is due upon project completion and before final delivery. All payments are non-refundable once project work has commenced. We accept payments via Sadapay, Raqami, Jazzcash, HBL Bank, UBL Bank, Meezan Bank, NayaPay, Easypaisa, and corporate bank transfers.'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px' } },
                    'Project completion time varies based on the selected plan and project scope. Basic plans have a quick turnaround, while Standard and Premium plans with database integration or enterprise architecture take longer based on scope.'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px' } },
                    'Important Notice: Apex Code is not responsible for any website crashes, technical failures, data loss, or security breaches that occur 6 months after project completion and final delivery. After this 6-month period, the client assumes full responsibility for website maintenance, security updates, plugin updates, backups, and all technical support. We offer separate maintenance and support packages that can be purchased to extend coverage beyond the 6-month period.'
                )
            ),

            // 🛒 4. WEBSITE FOR SALE PURCHASES
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '4. Website for Sale Purchases')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'All website-for-sale purchases are final and binding. We highly recommend reviewing live previews and templates thoroughly before making a purchase. Full ownership of the purchased website transfers to you once payment is completed. Reusing or redistributing our proprietary framework themes without authorization is not permitted. Pre-built website-for-sale purchases are final, so we recommend reviewing the live preview carefully before booking.'
                )
            ),

            // 💻 5. CUSTOM DEVELOPMENT PROJECTS
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '5. Custom Development Projects')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Custom development revisions follow the written scope agreed upon at project start. Any changes to the scope after project commencement may incur additional charges. Clients must provide all necessary content, images, and information in a timely manner. Delays caused by client non-responsiveness may affect project timelines. Clients are responsible for reviewing and approving deliverables at each stage. Limited revisions are included as per the agreed scope, and additional revisions beyond the scope may be billed separately.'
                )
            ),

            // 🔒 6. INTELLECTUAL PROPERTY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '6. Intellectual Property')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Upon full payment, all intellectual property rights for the custom-developed website transfer to the client. For website-for-sale purchases, full ownership transfers upon completion of payment. Replicating, pirating, or redistributing our specific framework themes without explicit authorization is strictly prohibited. You may not resell or redistribute any proprietary code or templates provided by Apex Code without written consent. Any third-party assets (plugins, images, libraries) used in your project remain the property of their respective owners and are subject to their licensing terms.'
                )
            ),

            // 🔄 7. REFUND POLICY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#eab308') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#eab308', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '7. Refund Policy')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Due to the operational nature of digital coding and domain transfers, all website-for-sale purchases are binding and non-refundable. For custom development projects, payments are non-refundable once work has commenced. If a project is canceled before work begins, the 50% advance payment may be refundable, minus any administrative fees. Any disputes regarding our services will be handled through direct communication. If a resolution cannot be reached, the matter may be escalated to formal dispute resolution.'
                )
            ),

            // 🛡️ 8. LIMITATION OF LIABILITY
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '8. Limitation of Liability')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Apex Code stands as a dedicated service provider and will not be held liable for sudden shifts in external ad network configurations, domain host downtime, hosting modifications caused by third-party configurations post-handover, or acts of God, natural disasters, or events beyond our reasonable control. To the maximum extent permitted by law, our total liability to you for any claims arising out of or relating to these terms or our services shall not exceed the total amount paid by you to us for the specific service in question. In no event shall Apex Code be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to lost profits, lost data, or business interruption.'
                )
            ),

            // 👤 9. USER RESPONSIBILITIES & CONDUCT
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '9. User Responsibilities & Conduct')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'You agree to provide accurate, complete, and current information when using our services, including contact details, project requirements, and payment information. You agree not to use our services for any illegal or unauthorized purpose, violate any applicable laws or regulations, attempt to gain unauthorized access to our systems, interfere with or disrupt our services or servers, or use our services to harass, abuse, or harm others. You represent that you own or have the necessary rights to all content you provide to us for your project.'
                )
            ),

            // 🔐 10. PRIVACY & DATA PROTECTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '10. Privacy & Data Protection')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'Our Privacy Policy, which is incorporated by reference into these Terms and Conditions, governs how we collect, use, and protect your personal information. We implement reasonable security measures to protect your data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.'
                )
            ),

            // ⚡ 11. TERMINATION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '11. Termination')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'You may terminate your use of our services at any time. However, payments made are non-refundable as outlined in Section 7. We reserve the right to terminate or suspend your access to our services at any time, without notice, for conduct that we believe violates these terms or is harmful to other users, us, or third parties.'
                )
            ),

            // 📝 12. CHANGES TO TERMS
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '12. Changes to Terms')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'We reserve the right to update these Terms and Conditions at any time. We will notify you of any changes by posting the new terms on this page with an updated "Last Updated" date. By continuing to use our services after changes are posted, you accept and agree to the updated Terms and Conditions.'
                )
            ),

            // ⚖️ 13. GOVERNING LAW & DISPUTE RESOLUTION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#eab308') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#eab308', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '13. Governing Law & Dispute Resolution')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'These Terms and Conditions shall be governed by and construed in accordance with the laws of Pakistan. In the event of any dispute arising out of or relating to these terms, you agree to first attempt to resolve the dispute informally by contacting us at book.apexcode@gmail.com. If the dispute cannot be resolved informally, it shall be resolved through binding arbitration in accordance with the rules of the relevant arbitration body in Pakistan.'
                )
            ),

            // 📞 14. CONTACT INFORMATION
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#00f2fe') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#00f2fe', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '14. Contact Information')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.9)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '500' } },
                    '📧 Email: book.apexcode@gmail.com'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px' } },
                    'If you have any questions, concerns, or requests regarding these Terms and Conditions, please contact us at the email address above.'
                )
            ),

            // 📄 15. ENTIRE AGREEMENT
            React.createElement('div', { style: sectionStyle },
                React.createElement('div', { style: glowLineStyle('#ff0080') }),
                React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' } },
                    React.createElement('span', { style: { color: '#ff0080', fontSize: '1.5rem' } }, '✦'),
                    React.createElement('h3', { style: { color: '#ffffff', fontSize: '1.65rem', fontWeight: '700', margin: 0 } }, '15. Entire Agreement')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300' } },
                    'These Terms and Conditions, together with our Privacy Policy and any other policies referenced herein, constitute the entire agreement between you and Apex Code regarding your use of our services and supersede all prior agreements and understandings.'
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.75)', lineHeight: '1.9', fontSize: '1.1rem', fontWeight: '300', marginTop: '15px', fontStyle: 'italic' } },
                    'By using our services, you acknowledge that you have read, understood, and agree to these Terms and Conditions and our Privacy Policy.'
                )
            )

        );
    } else if (currentPage === 'home' || currentPage === '') {

        // 🌌 Home Page Premium Glassmorphism UI
        // ====================== HOME PAGE MAIN ELEMENT ======================
        mainElement = React.createElement('main', {
            className: 'home-page',
            style: {
                padding: '60px 20px',
                minHeight: '85vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                overflow: 'hidden',
                background: 'transparent'
            }
        },



            // 2. SCROLLING SERVICE BANNER
            React.createElement('div', {
                style: {
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto 50px auto',
                    background: 'radial-gradient(ellipse at center, rgba(0, 242, 254, 0.05) 0%, rgba(8, 9, 15, 0.95) 80%)',
                    border: '1px solid rgba(0, 242, 254, 0.25)',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 242, 254, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    padding: '14px 0',
                    position: 'relative',
                    // Edge Fading Mask (Smooth transitions on edges)
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                    maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)'
                }
            },
                React.createElement('style', null, `
        @keyframes scrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        
        .scroll-track-v2 {
            display: inline-flex;
            align-items: center;
            white-space: nowrap;
            animation: scrollLeft 28s linear infinite;
            will-change: transform;
        }
        
        .scroll-track-v2:hover {
            animation-play-state: paused;
        }
        
        /* Glass Pill Card Styling */
        .premium-pill {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 8px 20px;
            margin: 0 8px;
            border-radius: 50px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
            cursor: pointer;
        }
        
        /* Interactive Hover Effect */
        .premium-pill:hover {
            background: rgba(0, 242, 254, 0.12);
            border-color: rgba(0, 242, 254, 0.5);
            box-shadow: 0 0 20px rgba(0, 242, 254, 0.3);
            transform: translateY(-2px) scale(1.03);
        }
        
        /* Glowing Micro Icon Container */
        .pill-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 26px;
            height: 26px;
            border-radius: 50%;
            background: rgba(0, 242, 254, 0.15);
            box-shadow: 0 0 10px rgba(0, 242, 254, 0.3);
            font-size: 0.85rem;
        }
        
        /* Tri-Color Holographic Text */
        .pill-text {
            font-weight: 800;
            font-size: 0.88rem;
            letter-spacing: 1.8px;
            text-transform: uppercase;
            background: linear-gradient(90deg, #ffffff 0%, #00f2fe 50%, #9b51e0 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            transition: all 0.3s ease;
        }
        
        .premium-pill:hover .pill-text {
            filter: drop-shadow(0 0 8px rgba(0, 242, 254, 0.8));
        }
        
        .pill-divider {
            color: rgba(255, 255, 255, 0.15);
            font-size: 0.9rem;
            margin: 0 4px;
        }
    `),
                React.createElement('div', { className: 'scroll-track-v2' },
                    [1, 2, 3, 4].map((_, groupIdx) =>
                        React.createElement('div', { key: groupIdx, style: { display: 'inline-flex', alignItems: 'center' } },
                            [
                                { text: "CODE BASE WEB DEVELOPMENT", icon: "⚡" },
                                { text: "WORDPRESS BASE WEB DEVELOPMENT", icon: "💎" },
                                { text: "SEO OPTIMIZATION", icon: "🚀" },
                                { text: "PUTTING ADS ON WEBSITE", icon: "🎯" }
                            ].map((item, itemIdx) =>
                                React.createElement(React.Fragment, { key: itemIdx },
                                    React.createElement('div', { className: 'premium-pill' },
                                        React.createElement('span', { className: 'pill-icon' }, item.icon),
                                        React.createElement('span', { className: 'pill-text' }, item.text)
                                    ),
                                    React.createElement('span', { className: 'pill-divider' }, "•")
                                )
                            )
                        )
                    )
                )
            ),


            // 🎨 INJECTING PREMIUM ANIMATIONS & HOVER EFFECTS (CSS)
            React.createElement('style', null, `
                @keyframes floatAnimation {
                    0% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(1deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                }
                @keyframes pulseGlow {
                    0% { transform: translate(-50%, -50%) scale(1); opacity: 0.15; }
                    50% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.25; }
                    100% { transform: translate(-50%, -50%) scale(1); opacity: 0.15; }
                }
                .premium-float-object { animation: floatAnimation 5s ease-in-out infinite; }
                .ambient-pulse-glow { animation: pulseGlow 6s ease-in-out infinite; }
                
                .cta-btn-primary:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 35px rgba(255, 0, 128, 0.5) !important;
                }
                .cta-btn-secondary:hover {
                    background: rgba(255, 255, 255, 0.08) !important;
                    border-color: rgba(255, 255, 255, 0.3) !important;
                    transform: translateY(-3px);
                }

                /* ✨ Beautiful Card Hover Uplift */
                .premium-card { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important; }
                .premium-card:hover { 
                    transform: translateY(-10px) scale(1.02); 
                    border-color: rgba(0, 242, 254, 0.4) !important; 
                    box-shadow: 0 30px 60px rgba(0, 242, 254, 0.12) !important; 
                }

                /* 🚀 Direct Page Navigation Cards */
                .nav-card { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important; cursor: pointer; }
                .nav-card:hover {
                    transform: translateY(-5px);
                    background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02)) !important;
                    border-color: rgba(255, 255, 255, 0.25) !important;
                    box-shadow: 0 15px 30px rgba(0,0,0,0.4) !important;
                }

                /* 🌄 HERO BACKGROUND SLIDER ANIMATIONS */
                @keyframes heroSlideFade {
                    0% { opacity: 0; transform: scale(1.08); }
                    8% { opacity: 0.4; transform: scale(1); }
                    33% { opacity: 0.4; transform: scale(1); }
                    41% { opacity: 0; transform: scale(1.08); }
                    100% { opacity: 0; transform: scale(1.08); }
                }
                .hero-slide-img {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    opacity: 0;
                    animation: heroSlideFade 15s infinite ease-in-out;
                    filter: brightness(0.35) contrast(1.1) saturate(1.2);
                }
                .hero-slide-img:nth-child(1) { animation-delay: 0s; }
                .hero-slide-img:nth-child(2) { animation-delay: 5s; }
                .hero-slide-img:nth-child(3) { animation-delay: 10s; }
            `),

            // 🚀 HERO SECTION (Split Layout)
            React.createElement('div', {
                style: {
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
                    gap: '50px', marginBottom: '90px', position: 'relative',
                    width: '100%',
                    maxWidth: '1350px',
                    minHeight: '650px',
                    flexWrap: 'wrap',
                    overflow: 'hidden',
                    padding: 'clamp(30px, 6vw, 60px) clamp(20px, 5vw, 50px)',
                    borderRadius: '40px',
                    boxShadow: '0 40px 80px rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)'
                }
            },

                // 🌅 PREMIUM SLIDING BACKGROUND CONTAINER
                React.createElement('div', {
                    style: {
                        position: 'absolute',
                        top: 0, left: 0,
                        width: '100%', height: '100%',
                        zIndex: 0,
                        borderRadius: '40px',
                        overflow: 'hidden',
                        backgroundColor: '#08090f'
                    }
                },
                    React.createElement('style', null, `
            /* 1. Horizontal Slide Animation */
            @keyframes slideHorizontal {
                0%, 25%   { transform: translateX(0%); }
                33%, 58%  { transform: translateX(-33.333%); }
                66%, 91%  { transform: translateX(-66.666%); }
                100%      { transform: translateX(0%); }
            }

            /* 2. Navigation Dots Sync Animation */
            @keyframes dot1 {
                0%, 25%   { background: #00f2fe; width: 40px; opacity: 1; }
                33%, 100% { background: #ffffff; width: 12px; opacity: 0.3; }
            }
            @keyframes dot2 {
                0%, 25%   { background: #ffffff; width: 12px; opacity: 0.3; }
                33%, 58%  { background: #00f2fe; width: 40px; opacity: 1; }
                66%, 100% { background: #ffffff; width: 12px; opacity: 0.3; }
            }
            @keyframes dot3 {
                0%, 58%   { background: #ffffff; width: 12px; opacity: 0.3; }
                66%, 91%  { background: #00f2fe; width: 40px; opacity: 1; }
                100%      { background: #ffffff; width: 12px; opacity: 0.3; }
            }

            .slider-track {
                display: flex;
                width: 300%;
                height: 100%;
                animation: slideHorizontal 15s infinite cubic-bezier(0.77, 0, 0.175, 1);
            }
            .slide-img {
                width: 33.333%;
                height: 100%;
                object-fit: cover;
                filter: brightness(0.65) contrast(1.15) saturate(1.1);
            }
            
            .nav-dot {
                height: 8px;
                border-radius: 20px;
                background: #ffffff;
                opacity: 0.3;
                transition: all 0.4s ease;
            }

            /* 📱 MOBILE RESPONSIVE: Text Center Karne Ke Liye */
            @media (max-width: 768px) {
                .hero-left-col {
                    align-items: center !important;
                    text-align: center !important;
                    flex: 1 1 100% !important;
                    width: 100% !important;
                }
                .hero-left-col > div {
                    text-align: center !important;
                    margin-left: auto !important;
                    margin-right: auto !important;
                }
                .hero-left-col h1 {
                    font-size: 1.8rem !important;
                    text-align: center !important;
                }
                .hero-left-col p {
                    text-align: center !important;
                    margin-left: auto !important;
                    margin-right: auto !important;
                }
                .hero-left-col > div:last-child {
                    justify-content: center !important;
                    width: 100% !important;
                }
            }

            /* 📱 CHOTI MOBILE SCREEN (480px se neeche) */
            @media (max-width: 480px) {
                .hero-left-col h1 {
                    font-size: 1.5rem !important;
                    line-height: 1.3 !important;
                }
                .hero-left-col p {
                    font-size: 1rem !important;
                }
                .hero-left-col {
                    padding: 0 8px !important;
                }
            }
        `),

                    // The Sliding Track
                    React.createElement('div', { className: 'slider-track' },
                        React.createElement('img', { className: 'slide-img', alt: 'Slide 1', src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80' }),
                        React.createElement('img', { className: 'slide-img', alt: 'Slide 2', src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80' }),
                        React.createElement('img', { className: 'slide-img', alt: 'Slide 3', src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80' })
                    ),

                    // Dark Mesh Overlay
                    React.createElement('div', {
                        style: {
                            position: 'absolute',
                            top: 0, left: 0,
                            width: '100%', height: '100%',
                            background: 'linear-gradient(135deg, rgba(8,9,15,0.92) 0%, rgba(8,9,15,0.4) 50%, rgba(8,9,15,0.92) 100%)',
                            zIndex: 1,
                            pointerEvents: 'none'
                        }
                    })
                ),

                // 🟢 SLIDER NAVIGATION BUTTONS / DOTS
                React.createElement('div', {
                    style: {
                        position: 'absolute',
                        bottom: '35px',
                        left: '50px',
                        display: 'flex',
                        gap: '8px',
                        zIndex: 3
                    }
                },
                    React.createElement('div', { className: 'nav-dot', style: { animation: 'dot1 15s infinite cubic-bezier(0.77, 0, 0.175, 1)' } }),
                    React.createElement('div', { className: 'nav-dot', style: { animation: 'dot2 15s infinite cubic-bezier(0.77, 0, 0.175, 1)' } }),
                    React.createElement('div', { className: 'nav-dot', style: { animation: 'dot3 15s infinite cubic-bezier(0.77, 0, 0.175, 1)' } })
                ),

                // LEFT COLUMN: Typography
                React.createElement('div', {
                    className: 'hero-left-col',
                    style: {
                        flex: '1 1 650px',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        position: 'relative',
                        zIndex: 3,
                        width: '100%'
                    }
                },
                    React.createElement('div', {
                        style: {
                            display: 'inline-block', padding: '8px 16px', marginBottom: '20px',
                            background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '50px', color: '#00f2fe', fontSize: 'clamp(0.65rem, 3vw, 0.85rem)',
                            whiteSpace: 'nowrap', fontWeight: '600', fontFamily: "'Bruno Ace SC', sans-serif",
                            letterSpacing: '1px', backdropFilter: 'blur(12px)',
                            boxShadow: '0 4px 15px rgba(0, 242, 254, 0.1)', boxSizing: 'border-box'
                        }
                    }, '✨ WELCOME TO APEX CODE'),

                    React.createElement('h1', {
                        style: {
                            fontSize: 'clamp(1.5rem, 5vw, 3.5rem)',
                            fontWeight: '600', fontFamily: "'Bruno Ace SC', sans-serif",
                            letterSpacing: '1px', margin: '0 0 20px 0', lineHeight: '1.15',
                            background: 'linear-gradient(90deg, #ffffff 0%, #b0c6ff 100%)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                        }
                    }, 'Software Engineering & Web Development ',
                        React.createElement('span', { style: { background: 'linear-gradient(90deg, #00f2fe 0%, #ff0080 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 4px 12px rgba(0, 242, 254, 0.3))' } }, 'A Global Remote Company')
                    ),

                    React.createElement('p', {
                        style: {
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                            maxWidth: '620px', margin: '0 0 45px 0', lineHeight: '1.7', minHeight: '60px'
                        }
                    },
                        React.createElement(TypewriterText, {
                            texts: [
                                'Apex Code delivers high-performance development.',
                                'Advanced SEO architecture, and strategic ad monetization.',
                                'Scale your business with code that converts.'
                            ],
                            speed: 40, delay: 2500
                        })
                    ),

                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            gap: '15px',
                            flexWrap: 'wrap',
                            width: '100%'
                        }
                    },
                        React.createElement('button', {
                            onClick: toServices,
                            className: 'cta-btn-primary',
                            style: {
                                padding: '18px 38px',
                                fontSize: '1rem',
                                fontWeight: '700',
                                borderRadius: '50px',
                                background: 'linear-gradient(90deg, #00f2fe, #ff0080)',
                                color: '#fff',
                                border: 'none',
                                cursor: 'pointer',
                                boxShadow: '0 8px 25px rgba(255, 0, 128, 0.25)',
                                transition: 'all 0.3s ease'
                            }
                        }, 'Explore Services'),
                        React.createElement('button', {
                            onClick: toPortfolio,
                            className: 'cta-btn-secondary',
                            style: {
                                padding: '18px 38px',
                                fontSize: '1rem',
                                fontWeight: '700',
                                borderRadius: '50px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                color: '#fff',
                                border: '1px solid rgba(255, 255, 255, 0.15)',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s ease'
                            }
                        }, 'View Portfolio')
                    )
                )
            ),

            React.createElement('div', {
                style: {
                    width: '100%',
                    maxWidth: '100%',
                    margin: '0 auto 100px auto',
                    overflow: 'hidden',
                    position: 'relative',
                    padding: 'clamp(15px, 4vw, 40px) 0',
                    maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
                }
            },
                React.createElement('style', null, `
        /* 1. Flawless Zero-Gap Infinite Loop */
        @keyframes superInfiniteScroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); } 
        }

        /* 2. Premium Neon Pulsing Backgrounds */
        @keyframes neonPulseGlow {
            0%, 100% { 
                box-shadow: 0 0 25px rgba(0, 242, 254, 0.2), inset 0 0 15px rgba(0, 242, 254, 0.15);
                border-color: rgba(0, 242, 254, 0.3);
            }
            50% { 
                box-shadow: 0 0 40px rgba(255, 0, 128, 0.3), inset 0 0 20px rgba(255, 0, 128, 0.2);
                border-color: rgba(255, 0, 128, 0.5);
            }
        }

        /* 3. Tech Ring Rotation */
        @keyframes spinTechRing {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .master-track {
            display: flex;
            gap: 50px;
            width: max-content;
            animation: superInfiniteScroll 35s linear infinite;
            will-change: transform;
        }

        .master-track:hover {
            animation-play-state: paused;
        }

        .premium-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            cursor: pointer;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            flex-shrink: 0;
            padding: 10px;
        }

        .premium-card:hover {
            transform: translateY(-12px) scale(1.08);
        }

        .avatar-super-container {
            width: 150px;
            height: 150px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
        }

        .spinning-ring {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            border-radius: 50%;
            border: 2px dashed rgba(0, 242, 254, 0.4);
            animation: spinTechRing 10s linear infinite;
            transition: all 0.3s ease;
        }

        .premium-card:hover .spinning-ring {
            border-color: rgba(255, 0, 128, 0.8);
            border-width: 3px;
            animation-duration: 4s;
        }

        .avatar-glow-core {
            width: 125px;
            height: 125px;
            border-radius: 50%;
            padding: 5px;
            background: rgba(15, 17, 26, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(16px);
            animation: neonPulseGlow 4s infinite ease-in-out;
            box-sizing: border-box;
            z-index: 2;
            overflow: hidden;
        }

        .avatar-img-premium {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
            filter: brightness(0.85) contrast(1.1) grayscale(15%);
            transition: all 0.4s ease;
        }

        .premium-card:hover .avatar-img-premium {
            filter: brightness(1.2) contrast(1.2) grayscale(0%);
            transform: scale(1.1);
        }

        .premium-title {
            color: rgba(255, 255, 255, 0.75);
            font-size: 1rem;
            font-weight: 700;
            font-family: 'Bruno Ace SC', sans-serif;
            letter-spacing: 1px;
            text-transform: uppercase;
            text-align: center;
            white-space: nowrap;
            transition: all 0.3s ease;
            text-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }

        .premium-card:hover .premium-title {
            color: transparent;
            background: linear-gradient(90deg, #00f2fe, #ff0080);
            -webkit-background-clip: text;
            background-clip: text;
            text-shadow: 0 4px 15px rgba(0, 242, 254, 0.4);
        }

        /* 📱 TABLET RESPONSIVE (1024px se neeche) */
        @media (max-width: 1024px) {
            .master-track {
                gap: 35px;
            }
            .avatar-super-container {
                width: 125px;
                height: 125px;
            }
            .avatar-glow-core {
                width: 105px;
                height: 105px;
            }
            .premium-title {
                font-size: 0.85rem;
            }
        }

        /* 📱 MOBILE RESPONSIVE (768px se neeche) */
        @media (max-width: 768px) {
            .master-track {
                gap: 25px;
                animation-duration: 25s;
            }
            .premium-card {
                gap: 12px;
                padding: 5px;
            }
            .avatar-super-container {
                width: 100px;
                height: 100px;
            }
            .spinning-ring {
                border-width: 1.5px;
            }
            .avatar-glow-core {
                width: 85px;
                height: 85px;
                padding: 3px;
            }
            .premium-title {
                font-size: 0.72rem;
                letter-spacing: 0.5px;
            }
        }

        /* 📱 CHOTI MOBILE SCREEN (480px se neeche) */
        @media (max-width: 480px) {
            .master-track {
                gap: 18px;
                animation-duration: 20s;
            }
            .premium-card {
                gap: 10px;
                padding: 3px;
            }
            .avatar-super-container {
                width: 85px;
                height: 85px;
            }
            .avatar-glow-core {
                width: 72px;
                height: 72px;
                padding: 2px;
            }
            .premium-title {
                font-size: 0.65rem;
                letter-spacing: 0.3px;
            }
        }
    `),

                React.createElement('div', { className: 'master-track' },

                    // ================= SET 1 (ORIGINAL ITEMS) =================
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=600&q=80', alt: 'WordPress' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'WordPress')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1610465299993-e6675c9f9efa?auto=format&fit=crop&w=600&q=80', alt: 'Shopify' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Shopify')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', alt: 'Code Web Dev' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Code Web Dev')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80', alt: 'Montage' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Montage')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', alt: 'AdSense' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'AdSense')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', alt: 'Adsterra' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Adsterra')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80', alt: 'Portfolio' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Portfolio')
                    ),

                    // ================= SET 2 (GAP FIX) =================
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=600&q=80', alt: 'WordPress' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'WordPress')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1610465299993-e6675c9f9efa?auto=format&fit=crop&w=600&q=80', alt: 'Shopify' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Shopify')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', alt: 'Code Web Dev' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Code Web Dev')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80', alt: 'Montage' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Montage')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', alt: 'AdSense' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'AdSense')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', alt: 'Adsterra' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Adsterra')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80', alt: 'Portfolio' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Portfolio')
                    ),

                    // ================= SET 3 (LARGE SCREEN FIX) =================
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=600&q=80', alt: 'WordPress' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'WordPress')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1610465299993-e6675c9f9efa?auto=format&fit=crop&w=600&q=80', alt: 'Shopify' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Shopify')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', alt: 'Code Web Dev' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Code Web Dev')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80', alt: 'Montage' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Montage')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', alt: 'AdSense' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'AdSense')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', alt: 'Adsterra' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Adsterra')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80', alt: 'Portfolio' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Portfolio')
                    ),

                    // ================= SET 4 (ULTRA WIDE SCREEN FIX) =================
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=600&q=80', alt: 'WordPress' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'WordPress')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1610465299993-e6675c9f9efa?auto=format&fit=crop&w=600&q=80', alt: 'Shopify' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Shopify')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', alt: 'Code Web Dev' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Code Web Dev')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80', alt: 'Montage' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Montage')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', alt: 'AdSense' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'AdSense')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', alt: 'Adsterra' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Adsterra')
                    ),
                    React.createElement('div', { className: 'premium-card' },
                        React.createElement('div', { className: 'avatar-super-container' },
                            React.createElement('div', { className: 'spinning-ring' }),
                            React.createElement('div', { className: 'avatar-glow-core' },
                                React.createElement('img', { className: 'avatar-img-premium', src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80', alt: 'Portfolio' })
                            )
                        ),
                        React.createElement('span', { className: 'premium-title' }, 'Portfolio')
                    )
                )
            ),


            // ✨ ULTRA-PREMIUM ANIMATED STATS BAR (NEXT-GEN CINEMATIC VERSION)
            React.createElement('div', {
                className: 'premium-stats-container',
                style: { width: '100%', display: 'flex', justifyContent: 'center', overflow: 'hidden', padding: '10px 0' }
            },

                // 🎨 CINEMATIC ANIMATIONS & RESPONSIVE GRID INJECTION
                React.createElement('style', {
                    dangerouslySetInnerHTML: {
                        __html: `
                        /* 🌟 Entrance & Ambient Keyframes */
                        @keyframes statsBarEntrance {
                            0% { opacity: 0; transform: translateY(40px) scale(0.98); }
                            100% { opacity: 1; transform: translateY(0) scale(1); }
                        }
                        
                        @keyframes ambientGlowPulse {
                            0% { 
                                border-color: rgba(255, 255, 255, 0.05); 
                                box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06); 
                            }
                            50% { 
                                border-color: rgba(255, 255, 255, 0.12); 
                                box-shadow: 0 35px 70px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 242, 254, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.12); 
                            }
                            100% { 
                                border-color: rgba(255, 255, 255, 0.05); 
                                box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06); 
                            }
                        }

                        .premium-stats-bar {
                            display: grid;
                            grid-template-columns: repeat(4, 1fr);
                            width: 100%;
                            max-width: 1140px;
                            margin-bottom: 60px;
                            padding: 45px 20px;
                            background: linear-gradient(135deg, rgba(10, 10, 18, 0.8) 0%, rgba(20, 20, 35, 0.5) 100%);
                            border: 1px solid rgba(255, 255, 255, 0.05);
                            border-radius: 32px;
                            backdrop-filter: blur(30px);
                            -webkit-backdrop-filter: blur(30px);
                            
                            /* Animations Applier */
                            animation: statsBarEntrance 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards,
                                      ambientGlowPulse 6s ease-in-out infinite;
                            will-change: transform, opacity, box-shadow;
                        }

                        .stat-box {
                            text-align: center;
                            padding: 15px 25px;
                            position: relative;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                            will-change: transform;
                        }
                        
                        /* Super Smooth Hover Jump */
                        .stat-box:hover {
                            transform: translateY(-8px) scale(1.02);
                        }
                        
                        /* Premium Glass Dividers (Desktop Only) */
                        .stat-box:not(:last-child)::after {
                            content: '';
                            position: absolute;
                            right: 0;
                            top: 10%;
                            height: 80%;
                            width: 1px;
                            background: linear-gradient(to bottom, transparent via rgba(255, 255, 255, 0.12) to transparent);
                            transition: opacity 0.3s ease;
                        }
                        .stat-box:hover::after, .stat-box:hover + .stat-box::after {
                            opacity: 0.3; /* Fade out dividers near active hover */
                        }
                        
                        .stat-number {
                            font-size: 3.6rem; 
                            font-weight: 950; 
                            line-height: 1.05;
                            margin-bottom: 10px;
                            letter-spacing: -1.5px;
                            display: inline-block;
                            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease;
                            will-change: transform, filter;
                        }
                        
                        /* Dynamic Scaling inside the hovered container */
                        .stat-box:hover .stat-number {
                            transform: scale(1.08);
                        }

                        .stat-label {
                            color: rgba(255, 255, 255, 0.45); 
                            font-size: 0.85rem; 
                            font-weight: 800; 
                            letter-spacing: 2px; 
                            text-transform: uppercase;
                            transition: all 0.4s ease;
                            position: relative;
                        }
                        
                        /* Subtle label slide up/brighten */
                        .stat-box:hover .stat-label {
                            color: #ffffff;
                            letter-spacing: 2.3px;
                        }

                        /* 📱 Tablets Screen Optimization (2 Columns) */
                        @media (max-width: 992px) {
                            .premium-stats-bar {
                                grid-template-columns: repeat(2, 1fr);
                                gap: 40px 0;
                                padding: 40px 20px;
                                border-radius: 26px;
                            }
                            .stat-box:nth-child(2n)::after {
                                display: none !important;
                            }
                            .stat-number {
                                font-size: 3.2rem;
                            }
                        }

                        /* 📱 Mobile Screen Optimization (1 Column Absolute Smooth) */
                        @media (max-width: 520px) {
                            .premium-stats-bar {
                                grid-template-columns: 1fr;
                                gap: 45px 0;
                                padding: 50px 15px;
                                margin-bottom: 40px;
                            }
                            .stat-box {
                                padding: 10px;
                            }
                            .stat-box::after {
                                display: none !important;
                            }
                            .stat-number {
                                font-size: 3rem;
                            }
                            .stat-label {
                                font-size: 0.8rem;
                                letter-spacing: 1.5px;
                            }
                            .stat-box:hover {
                                transform: translateY(-4px) scale(1.01); /* Reduced motion for mobile */
                            }
                        }
                    `}
                }),

                // 🌐 UI GRID CONTAINER
                React.createElement('div', { className: 'premium-stats-bar', style: { background: 'transparent', backgroundColor: 'transparent', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', padding: '30px 10px', gap: '20px' } },

                    // Stat 1: Projects Completed
                    React.createElement('div', { className: 'stat-box', style: { background: 'transparent', backgroundColor: 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' } },
                        // Premium Floating SVG Icon (Briefcase)
                        React.createElement('svg', {
                            className: 'animated-icon float-icon',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: '#00f2fe',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            style: { width: '45px', height: '45px', marginBottom: '12px', filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.35))', background: 'transparent' }
                        },
                            React.createElement('path', { d: 'M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z' }),
                            React.createElement('path', { d: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' })
                        ),
                        React.createElement('div', {
                            className: 'stat-number',
                            style: { background: 'linear-gradient(90deg, #00f2fe, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 6px 15px rgba(0, 242, 254, 0.25))' }
                        },
                            React.createElement(AnimatedCounter, { end: 50, suffix: '+' })
                        ),
                        React.createElement('div', { className: 'stat-label' }, 'Projects Completed')
                    ),

                    // Stat 2: Expert Members
                    React.createElement('div', { className: 'stat-box', style: { background: 'transparent', backgroundColor: 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' } },
                        // Premium Pulsing SVG Icon (Users)
                        React.createElement('svg', {
                            className: 'animated-icon pulse-icon',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: '#ff0080',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            style: { width: '45px', height: '45px', marginBottom: '12px', filter: 'drop-shadow(0 4px 10px rgba(255, 0, 128, 0.35))', background: 'transparent' }
                        },
                            React.createElement('path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }),
                            React.createElement('circle', { cx: '9', cy: '7', r: '4' }),
                            React.createElement('path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }),
                            React.createElement('path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' })
                        ),
                        React.createElement('div', {
                            className: 'stat-number',
                            style: { background: 'linear-gradient(90deg, #ff0080, #ff8c00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 6px 15px rgba(255, 0, 128, 0.25))' }
                        },
                            React.createElement(AnimatedCounter, { end: 10, suffix: '+' })
                        ),
                        React.createElement('div', { className: 'stat-label' }, 'Expert Members')
                    ),

                    // Stat 3: Satisfied Clients
                    React.createElement('div', { className: 'stat-box', style: { background: 'transparent', backgroundColor: 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' } },
                        // Premium Heartbeat SVG Icon (Heart)
                        React.createElement('svg', {
                            className: 'animated-icon heartbeat-icon',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: '#00e28c',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            style: { width: '45px', height: '45px', marginBottom: '12px', filter: 'drop-shadow(0 4px 10px rgba(0, 224, 140, 0.35))', background: 'transparent' }
                        },
                            React.createElement('path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' })
                        ),
                        React.createElement('div', {
                            className: 'stat-number',
                            style: { background: 'linear-gradient(90deg, #00e28c, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 6px 15px rgba(0, 224, 140, 0.25))' }
                        },
                            React.createElement(AnimatedCounter, { end: 20, suffix: '+' })
                        ),
                        React.createElement('div', { className: 'stat-label' }, 'Satisfied Clients')
                    ),

                    // Stat 4: Years Experience
                    React.createElement('div', { className: 'stat-box', style: { background: 'transparent', backgroundColor: 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' } },
                        // Premium Swing SVG Icon (Award/Star)
                        React.createElement('svg', {
                            className: 'animated-icon swing-icon',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            stroke: '#ffbd2e',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            style: { width: '45px', height: '45px', marginBottom: '12px', filter: 'drop-shadow(0 4px 10px rgba(255, 189, 46, 0.35))', background: 'transparent' }
                        },
                            React.createElement('circle', { cx: '12', cy: '8', r: '7' }),
                            React.createElement('polyline', { points: '8.21 13.89 7 23 12 20 17 23 15.79 13.88' })
                        ),
                        React.createElement('div', {
                            className: 'stat-number',
                            style: { background: 'linear-gradient(90deg, #ffbd2e, #ff0080)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 6px 15px rgba(255, 189, 46, 0.25))' }
                        },
                            React.createElement(AnimatedCounter, { end: 2, suffix: '+' })
                        ),
                        React.createElement('div', { className: 'stat-label' }, 'Years Experience')
                    )
                )
            ),


            // 💎 1. KHOOBSURAT HIGHLIGHT CARDS GRID
            React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '25px', justifyContent: 'center', width: '100%', maxWidth: '1140px', marginBottom: '80px' } },
                // Card 1
                React.createElement('div', { className: 'premium-card', style: { flex: '1 1 320px', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '40px 30px', textAlign: 'left', backdropFilter: 'blur(20px)' } },
                    React.createElement('div', { style: { width: '55px', height: '55px', borderRadius: '14px', background: 'rgba(0, 242, 254, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '20px', border: '1px solid rgba(0, 242, 254, 0.2)' } }, '⚡'),
                    React.createElement('h3', { style: { color: '#fff', fontSize: '1.4rem', marginBottom: '12px', fontWeight: '700' } }, 'Clean Architecture'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: '1.6' } }, 'Custom framework deployments designed for blazing fast render speeds, unbreakable security layers, and fluid UX flow.')
                ),
                // Card 2
                React.createElement('div', { className: 'premium-card', style: { flex: '1 1 320px', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '40px 30px', textAlign: 'left', backdropFilter: 'blur(20px)' } },
                    React.createElement('div', { style: { width: '55px', height: '55px', borderRadius: '14px', background: 'rgba(255, 0, 128, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '20px', border: '1px solid rgba(255, 0, 128, 0.2)' } }, '📈'),
                    React.createElement('h3', { style: { color: '#fff', fontSize: '1.4rem', marginBottom: '12px', fontWeight: '700' } }, 'Growth & Ranking'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: '1.6' } }, 'Dominate search visibility with programmatic technical SEO execution. We build layout schemas that search engines love.')
                ),
                // Card 3
                React.createElement('div', { className: 'premium-card', style: { flex: '1 1 320px', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '40px 30px', textAlign: 'left', backdropFilter: 'blur(20px)' } },
                    React.createElement('div', { style: { width: '55px', height: '55px', borderRadius: '14px', background: 'rgba(0, 224, 140, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '20px', border: '1px solid rgba(0, 224, 140, 0.2)' } }, '💸'),
                    React.createElement('h3', { style: { color: '#fff', fontSize: '1.4rem', marginBottom: '12px', fontWeight: '700' } }, 'Smart Monetization'),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: '1.6' } }, 'Maximize revenue with surgical ad unit optimization. Native script integrations for AdSense, Adsterra, and Monetag.')
                )
            ),

            // 🖼️ 2. ALTERNATING CONTENT + IMAGE INTERACTIVE BLOCKS
            React.createElement('div', { style: { width: '100%', maxWidth: '1140px', display: 'flex', flexDirection: 'column', gap: '100px', marginBottom: '100px' } },

                // Block A: Text Left, Image/Graphic Right
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' } },
                    React.createElement('div', { style: { flex: '1 1 500px', textAlign: 'left' } },
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.2rem', fontWeight: '800', marginBottom: '15px' } }, 'High-Converting UI Experience'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.7' } }, 'Hum aisi websites design karte hain jo na sirf dikhne mein khoobsurat hain balki unka UX user retention ko barha deta hai. Glassmorphism styling aur ultra-smooth animations ke sath customer loyalty aur business growth dono double ho jati hain.')
                    ),
                    // Glassmorphic Interactive Layout Frame acting as website graphic image
                    React.createElement('div', { style: { flex: '1 1 450px', height: '260px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.1), rgba(255, 0, 128, 0.05))', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' } },
                        React.createElement('div', { style: { width: '80%', height: '70%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', color: '#00f2fe', fontSize: '1.5rem', fontWeight: 'bold' } }, '🌐 Responsive Layout Mockup',
                            React.createElement('div', { style: { marginTop: '15px', width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' } }),
                            React.createElement('div', { style: { marginTop: '10px', width: '60%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' } })
                        )
                    )
                ),

                // Block B: Image/Graphic Left, Text Right
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap-reverse' } },
                    // Revenue Graphic Frame
                    React.createElement('div', { style: { flex: '1 1 450px', height: '260px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(255, 0, 128, 0.1), rgba(0, 224, 140, 0.05))', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' } },
                        React.createElement('div', { style: { width: '80%', height: '70%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } },
                            React.createElement('span', { style: { color: '#ff0080', fontWeight: 'bold', fontSize: '1.2rem' } }, '📊 Monetization Engine Active'),
                            React.createElement('div', { style: { display: 'flex', gap: '10px', alignItems: 'flex-end', height: '70px', marginTop: '10px' } },
                                React.createElement('div', { style: { width: '20%', height: '40%', background: '#ff0080', borderRadius: '4px' } }),
                                React.createElement('div', { style: { width: '20%', height: '65%', background: '#00f2fe', borderRadius: '4px' } }),
                                React.createElement('div', { style: { width: '20%', height: '50%', background: '#rgba(255,255,255,0.2)', borderRadius: '4px' } }),
                                React.createElement('div', { style: { width: '20%', height: '95%', background: '#00e28c', borderRadius: '4px' } })
                            )
                        )
                    ),
                    React.createElement('div', { style: { flex: '1 1 500px', textAlign: 'left' } },
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.2rem', fontWeight: '800', marginBottom: '15px' } }, 'Advanced Revenue & Ad Placement'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.7' } }, 'Har impression qeemti hai. Apex Code premium network scripts (AdSense, Adsterra, Monetag) ko is tarah implement karta hai ke aapka CTR aur CPM skyrocket ho jata hai bina user experience ko kharab kiye.')
                    )
                ),

                // Block C: Text Left, Image/Graphic Right
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' } },
                    React.createElement('div', { style: { flex: '1 1 500px', textAlign: 'left' } },
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.2rem', fontWeight: '800', marginBottom: '15px' } }, 'Technical Search Domination'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.7' } }, 'Google core web vitals ko prortize karta hai. Humari SEO architecture clean schemas aur metadata integration ke sath aati hai taake aapki platform search terms par organic top rankings hasil kar sake.')
                    ),
                    // SEO Dashboard Graphic Frame
                    React.createElement('div', { style: { flex: '1 1 450px', height: '260px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(0, 224, 140, 0.1), rgba(0, 242, 254, 0.05))', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' } },
                        React.createElement('div', { style: { width: '80%', height: '70%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px' } },
                            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', color: '#00e28c', fontWeight: 'bold' } },
                                React.createElement('span', null, '🔍 SEO Core Audit'),
                                React.createElement('span', null, '100% Score')
                            ),
                            React.createElement('div', { style: { marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' } },
                                React.createElement('div', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }, '✓ Sitemap.xml Indexed'),
                                React.createElement('div', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }, '✓ Schema Markup Injected'),
                                React.createElement('div', { style: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }, '✓ Ultra-Low LCP Speed Passed')
                            )
                        )
                    )
                )
            ),

            // 🎯 3. ULTRA-PREMIUM QUICK NAVIGATION CARDS GRID (Bespoke Portal Hub)
            React.createElement('div', {
                style: {
                    width: '100%',
                    maxWidth: '1140px',
                    textAlign: 'left',
                    marginBottom: '35px',
                    position: 'relative'
                }
            },
                // Injecting Individual Card Glow Animations & Micro-Interactions
                React.createElement('style', null, `
                    .premium-portal-card {
                        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
                        cursor: pointer;
                        position: relative;
                        overflow: hidden;
                    }
                    .premium-portal-card .arrow-shift {
                        transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                        display: inline-block;
                    }
                    
                    /* Individual Hover Engine for unique brand glows */
                    .portal-services:hover {
                        transform: translateY(-8px) scale(1.015);
                        border-color: rgba(0, 242, 254, 0.4) !important;
                        box-shadow: 0 25px 50px rgba(0, 242, 254, 0.14), inset 0 1px 15px rgba(0, 242, 254, 0.05) !important;
                        background: linear-gradient(135deg, rgba(0, 242, 254, 0.06), rgba(255,255,255,0.02)) !important;
                    }
                    .portal-portfolio:hover {
                        transform: translateY(-8px) scale(1.015);
                        border-color: rgba(255, 0, 128, 0.4) !important;
                        box-shadow: 0 25px 50px rgba(255, 0, 128, 0.14), inset 0 1px 15px rgba(255, 0, 128, 0.05) !important;
                        background: linear-gradient(135deg, rgba(255, 0, 128, 0.06), rgba(255,255,255,0.02)) !important;
                    }
                    .portal-marketplace:hover {
                        transform: translateY(-8px) scale(1.015);
                        border-color: rgba(0, 224, 140, 0.4) !important;
                        box-shadow: 0 25px 50px rgba(0, 224, 140, 0.14), inset 0 1px 15px rgba(0, 224, 140, 0.05) !important;
                        background: linear-gradient(135deg, rgba(0, 224, 140, 0.06), rgba(255,255,255,0.02)) !important;
                    }
                    .portal-jobs:hover {
                        transform: translateY(-8px) scale(1.015);
                        border-color: rgba(255, 189, 46, 0.4) !important;
                        box-shadow: 0 25px 50px rgba(255, 189, 46, 0.14), inset 0 1px 15px rgba(255, 189, 46, 0.05) !important;
                        background: linear-gradient(135deg, rgba(255, 189, 46, 0.06), rgba(255,255,255,0.02)) !important;
                    }

                    /* Arrow trigger on card hover */
                    .premium-portal-card:hover .arrow-shift {
                        transform: translateX(6px);
                    }
                `),

                // Section Header Details
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' } },
                    React.createElement('span', { style: { width: '8px', height: '8px', borderRadius: '50%', background: 'linear-gradient(90deg, #00f2fe, #ff0080)' } }),
                    React.createElement('h2', { style: { color: '#fff', fontSize: '2.2rem', fontWeight: '900', margin: '0', letterSpacing: '-0.5px' } }, 'Quick Portals')
                ),
                React.createElement('p', { style: { color: 'rgba(255,255,255,0.45)', margin: '0 0 35px 0', fontSize: '1.05rem', fontWeight: '400' } }, 'Directly navigate to specific hub segments inside the Apex Code architecture.')
            ),

            React.createElement('div', {
                style: {
                    display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center',
                    width: '100%', maxWidth: '1140px', marginBottom: '60px'
                }
            },

                // 💎 Card 1: Services (Cyan Glow Theme)
                React.createElement('div', {
                    onClick: toServices,
                    className: 'premium-portal-card portal-services',
                    style: {
                        flex: '1 1 250px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '22px', padding: '35px 28px', backdropFilter: 'blur(15px)',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                    }
                },
                    // Micro-indicator Bar
                    React.createElement('div', { style: { width: '35px', height: '4px', background: '#00f2fe', borderRadius: '10px', marginBottom: '20px' } }),
                    React.createElement('h4', { style: { color: '#fff', margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' } },
                        'Explore Services ',
                        React.createElement('span', { className: 'arrow-shift', style: { color: '#00f2fe' } }, '→')
                    ),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', margin: '0', fontSize: '0.9rem', lineHeight: '1.6' } }, 'View professional packages for production-grade development, deep technical SEO, and ad scaling workflows.')
                ),

                // 💎 Card 2: Portfolio (Pink Glow Theme)
                React.createElement('div', {
                    onClick: toPortfolio,
                    className: 'premium-portal-card portal-portfolio',
                    style: {
                        flex: '1 1 250px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '22px', padding: '35px 28px', backdropFilter: 'blur(15px)',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                    }
                },
                    // Micro-indicator Bar
                    React.createElement('div', { style: { width: '35px', height: '4px', background: '#ff0080', borderRadius: '10px', marginBottom: '20px' } }),
                    React.createElement('h4', { style: { color: '#fff', margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' } },
                        'Our Portfolio ',
                        React.createElement('span', { className: 'arrow-shift', style: { color: '#ff0080' } }, '→')
                    ),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', margin: '0', fontSize: '0.9rem', lineHeight: '1.6' } }, 'Inspect our live production systems, case studies, and corporate engineering deployments across global sectors.')
                ),

                // 💎 Card 3: Marketplace (Emerald Glow Theme)
                React.createElement('div', {
                    onClick: toWebsitesForSale,
                    className: 'premium-portal-card portal-marketplace',
                    style: {
                        flex: '1 1 250px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '22px', padding: '35px 28px', backdropFilter: 'blur(15px)',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                    }
                },
                    // Micro-indicator Bar
                    React.createElement('div', { style: { width: '35px', height: '4px', background: '#00e28c', borderRadius: '10px', marginBottom: '20px' } }),
                    React.createElement('h4', { style: { color: '#fff', margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' } },
                        'Marketplace ',
                        React.createElement('span', { className: 'arrow-shift', style: { color: '#00e28c' } }, '→')
                    ),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', margin: '0', fontSize: '0.9rem', lineHeight: '1.6' } }, 'Acquire ready-to-monetize assets, pre-built premium templates, and fully functional systems instantly.')
                ),

                // 💎 Card 4: Career Hub (Amber Glow Theme)
                React.createElement('div', {
                    onClick: () => setCurrentPage('available-jobs'),
                    className: 'premium-portal-card portal-jobs',
                    style: {
                        flex: '1 1 250px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '22px', padding: '35px 28px', backdropFilter: 'blur(15px)',
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1)'
                    }
                },
                    // Micro-indicator Bar
                    React.createElement('div', { style: { width: '35px', height: '4px', background: '#ffbd2e', borderRadius: '10px', marginBottom: '20px' } }),
                    React.createElement('h4', { style: { color: '#fff', margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' } },
                        'Career Hub ',
                        React.createElement('span', { className: 'arrow-shift', style: { color: '#ffbd2e' } }, '→')
                    ),
                    React.createElement('p', { style: { color: 'rgba(255,255,255,0.5)', margin: '0', fontSize: '0.9rem', lineHeight: '1.6' } }, 'Join Apex Code. Explore production-level developer trajectories, engineering ecosystems, and available roles.')
                ),
                // 🌌 4. EXTRA MOTION-EFFECT DETAIL SECTION (Fully English & Customizable)
                React.createElement('div', {
                    style: {
                        width: '100%',
                        maxWidth: '1140px',
                        marginTop: '80px',
                        padding: '40px 20px',
                        textAlign: 'center',
                        position: 'relative'
                    }
                },
                    // Injecting Dynamic Text & Shape Motion Keyframes
                    React.createElement('style', null, `
                    @keyframes textGradientShift {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                    @keyframes waveMotion {
                        0% { transform: translateY(0px) scale(1); }
                        50% { transform: translateY(-8px) scale(1.01); }
                        100% { transform: translateY(0px) scale(1); }
                    }
                    @keyframes gridGlowMove {
                        0% { opacity: 0.3; transform: scale(0.98); }
                        50% { opacity: 0.6; transform: scale(1.02); }
                        100% { opacity: 0.3; transform: scale(0.98); }
                    }
                    
                    /* CSS Classes for Automatic Motion Triggers */
                    .moving-neon-text {
                        background: linear-gradient(90deg, #00f2fe, #ff0080, #ffbd2e, #00f2fe);
                        background-size: 300% 300%;
                        animation: textGradientShift 8s linear infinite;
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }
                    .wave-text-block-1 { animation: waveMotion 5s ease-in-out infinite; }
                    .wave-text-block-2 { animation: waveMotion 5s ease-in-out infinite; animation-delay: -2.5s; }
                    
                    .premium-grid-bg {
                        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                        background-image: radial-gradient(rgba(255,255,255,0.015) 1px, transparent 0);
                        background-size: 24px 24px;
                        animation: gridGlowMove 10s ease-in-out infinite;
                        pointer-events: none; z-index: 0;
                    }
                `),

                    // Subtle Background Grid Effect
                    React.createElement('div', { className: 'premium-grid-bg' }),
React.createElement(EngineeringSlider),
                    // Moving Animated Core Title
                    React.createElement('h2', {
                        className: 'moving-neon-text',
                        style: {
                            fontSize: '2.5rem',
                            fontWeight: '900',
                            marginBottom: '15px',
                            letterSpacing: '-0.5px'
                        }
                    }, 'Our Philosophy & Engineering Standards'),

                    React.createElement('p', {
                        style: { color: 'rgba(255,255,255,0.4)', maxWidth: '650px', margin: '0 auto 50px auto', fontSize: '1rem', lineHeight: '1.6' }
                    }, 'We refine every line of code to ensure your digital ecosystem operates with maximum scalability, absolute security, and peak performance standards.'),

                    // 2-Column Floating Detail Structure
                    React.createElement('div', {
                        style: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '30px',
                            justifyContent: 'center',
                            position: 'relative',
                            zIndex: '1'
                        }
                    },
                        // Left Floating Detail Block
                        React.createElement('div', {
                            className: 'wave-text-block-1',
                            style: {
                                flex: '1 1 450px',
                                background: 'rgba(255, 255, 255, 0.01)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: '24px',
                                padding: '35px',
                                textAlign: 'left',
                                backdropFilter: 'blur(5px)'
                            }
                        },
                            React.createElement('span', { style: { fontSize: '0.8rem', color: '#00f2fe', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' } }, '01 / TECHNICAL INFRASTRUCTURE'),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.4rem', margin: '0 0 12px 0', fontWeight: '700' } }, 'Next-Gen Core Optimization'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: '1.7', margin: '0' } }, 'Feel free to modify this text as needed. Apex Code monitors every digital asset based on absolute rendering parameters to keep bounce rates exceptionally low and processing speeds lightning fast.')
                        ),

                        // Right Floating Detail Block (Out of sync delay for natural wave look)
                        React.createElement('div', {
                            className: 'wave-text-block-2',
                            style: {
                                flex: '1 1 450px',
                                background: 'rgba(255, 255, 255, 0.01)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: '24px',
                                padding: '35px',
                                textAlign: 'left',
                                backdropFilter: 'blur(5px)'
                            }
                        },
                            React.createElement('span', { style: { fontSize: '0.8rem', color: '#ff0080', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '10px' } }, '02 / REVENUE STRATEGY'),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.4rem', margin: '0 0 12px 0', fontWeight: '700' } }, 'Algorithmic Ad Optimization'),
                            React.createElement('p', { style: { color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: '1.7', margin: '0' } }, 'Customize this section to match your voice. We build complex script delivery mechanics that maintain high CPM yield triggers and stable ad viewability even under constrained network conditions.')
                        )
                    )
                ),
                // 🎛️ 5. ULTRA-PREMIUM ECOSYSTEM ACTION DIRECTORY (WITH EMBEDDED IMAGE MOCKUPS)
                // 🎛️ 5. ULTRA-PREMIUM ECOSYSTEM ACTION DIRECTORY (CAROUSEL - AUTO-START + INFINITE LOOP)
                // 🎛️ 5. ULTRA-PREMIUM ECOSYSTEM ACTION DIRECTORY (CAROUSEL - FIXED VERSION)
                React.createElement('div', {
                    style: {
                        width: '100%',
                        maxWidth: '1140px',
                        marginTop: '90px',
                        padding: '60px 30px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                        position: 'relative',
                        textAlign: 'left'
                    }
                },
                    React.createElement('style', null, `
    .action-carousel-wrapper {
        position: relative;
        overflow: hidden;
        width: 100%;
        margin-top: 40px;
        padding: 0 60px;
    }
    .action-carousel-track {
        display: flex;
        transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        gap: 25px;
        will-change: transform;
    }
    .action-carousel-slide {
        flex: 0 0 calc((100% - 50px) / 3);
        min-width: 0;
    }
    .action-detail-card {
        background: rgba(255, 255, 255, 0.01);
        border: 1px solid rgba(255, 255, 255, 0.04);
        border-radius: 24px;
        padding: 25px;
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        position: relative;
        overflow: hidden;
        backdrop-filter: blur(20px);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
    }
    .action-detail-card:hover {
        transform: translateY(-6px);
        background: rgba(255, 255, 255, 0.02);
    }
    
    .badge-glow-cyan { box-shadow: 0 0 15px rgba(0, 242, 254, 0.3); }
    .badge-glow-pink { box-shadow: 0 0 15px rgba(255, 0, 128, 0.3); }
    .badge-glow-emerald { box-shadow: 0 0 15px rgba(0, 224, 140, 0.3); }
    .badge-glow-amber { box-shadow: 0 0 15px rgba(255, 189, 46, 0.3); }

    .inline-action-btn {
        transition: all 0.3s ease;
        cursor: pointer;
        margin-top: 15px;
    }
    .inline-action-btn:hover {
        letter-spacing: 0.5px;
        opacity: 0.9;
    }
    
    .card-image-mockup {
        width: 100%;
        height: 130px;
        border-radius: 14px;
        margin-bottom: 20px;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .carousel-arrow-btn {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 30;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: rgba(10, 10, 20, 0.9);
        border: 2px solid rgba(0, 242, 254, 0.6);
        color: #00f2fe;
        font-size: 1.6rem;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        transition: all 0.3s ease;
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.7), 0 0 40px rgba(0, 242, 254, 0.15);
        text-shadow: 0 0 20px rgba(0, 242, 254, 0.5);
    }
    .carousel-arrow-btn:hover {
        background: rgba(0, 242, 254, 0.2);
        border-color: #00f2fe;
        transform: translateY(-50%) scale(1.12);
        box-shadow: 0 8px 50px rgba(0, 242, 254, 0.4), 0 0 60px rgba(0, 242, 254, 0.15);
        color: #fff;
    }
    .carousel-arrow-btn.left { left: 0px; }
    .carousel-arrow-btn.right { right: 0px; }

    @media (max-width: 600px) {
        .action-carousel-wrapper { padding: 0 35px; }
        .action-carousel-slide {
            flex: 0 0 100%;
        }
        .carousel-arrow-btn {
            width: 40px;
            height: 40px;
            font-size: 1rem;
        }
        .carousel-arrow-btn.left { left: 0px; }
        .carousel-arrow-btn.right { right: 0px; }
    }
    @media (min-width: 601px) and (max-width: 1024px) {
        .action-carousel-wrapper { padding: 0 45px; }
        .action-carousel-slide {
            flex: 0 0 calc((100% - 25px) / 2);
        }
        .carousel-arrow-btn {
            width: 46px;
            height: 46px;
            font-size: 1.3rem;
        }
        .carousel-arrow-btn.left { left: 0px; }
        .carousel-arrow-btn.right { right: 0px; }
    }
`),

                    React.createElement('div', { style: { maxWidth: '700px' } },
                        React.createElement('span', { style: { color: '#ff0080', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '2px', display: 'block', marginBottom: '12px' } }, 'SYSTEM ARCHITECTURE MAP'),
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.4rem', fontWeight: '900', margin: '0 0 15px 0', letterSpacing: '-0.5px' } }, 'Command Center & Navigation Directory'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', lineHeight: '1.6', margin: '0' } }, 'A complete architectural breakdown of the key operational buttons, action parameters, and target systems configured across the Apex Code ecosystem.')
                    ),

                    // 🎯 CAROUSEL COMPONENT - Proper React Component
                    React.createElement(CarouselComponent, {
                        toServices: toServices,
                        toPortfolio: toPortfolio,
                        toWebsitesForSale: toWebsitesForSale,
                        setCurrentPage: setCurrentPage
                    })
                ),
                // 🏷️ 6. APEX CODE COMPREHENSIVE TIER CATALOG (Ultra-Premium Redesign)
                React.createElement('div', {
                    style: {
                        width: '100%',
                        maxWidth: '1140px',
                        marginTop: '100px',
                        padding: '60px 20px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        position: 'relative',
                        textAlign: 'left'
                    }
                },
                    // Highly Optimized UI Style Tokens for Grid and Cards
                    React.createElement('style', null, `
                    .catalog-suite-wrapper {
                        margin-bottom: 80px;
                    }
                    .tier-responsive-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                        gap: 28px;
                        margin-top: 30px;
                    }
                    .premium-suite-card {
                        background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.005));
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        border-radius: 24px;
                        padding: 40px 30px;
                        backdrop-filter: blur(25px);
                        -webkit-backdrop-filter: blur(25px);
                        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        position: relative;
                        box-shadow: inset 0 1px 1px rgba(255,255,255,0.05);
                    }
                    
                    /* Dynamic Theme Hover Mechanics with Soft Ambient Shadows */
                    .card-suite-code:hover {
                        transform: translateY(-8px);
                        border-color: rgba(0, 242, 254, 0.4) !important;
                        box-shadow: 0 30px 60px rgba(0, 242, 254, 0.12), inset 0 1px 10px rgba(0, 242, 254, 0.05) !important;
                    }
                    .card-suite-wp:hover {
                        transform: translateY(-8px);
                        border-color: rgba(255, 0, 128, 0.4) !important;
                        box-shadow: 0 30px 60px rgba(255, 0, 128, 0.12), inset 0 1px 10px rgba(255, 0, 128, 0.05) !important;
                    }
                    .card-suite-seo:hover {
                        transform: translateY(-8px);
                        border-color: rgba(0, 224, 140, 0.4) !important;
                        box-shadow: 0 30px 60px rgba(0, 224, 140, 0.12), inset 0 1px 10px rgba(0, 224, 140, 0.05) !important;
                    }
                    .card-suite-ads:hover {
                        transform: translateY(-8px);
                        border-color: rgba(255, 189, 46, 0.4) !important;
                        box-shadow: 0 30px 60px rgba(255, 189, 46, 0.12), inset 0 1px 10px rgba(255, 189, 46, 0.05) !important;
                    }

                    /* Feature List Item Typography */
                    .suite-feature-item {
                        color: rgba(255, 255, 255, 0.55);
                        font-size: 0.92rem;
                        line-height: 1.5;
                        margin-bottom: 12px;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }
                `),

                    // Core Layout Header
                    React.createElement('div', { style: { maxWidth: '750px', marginBottom: '60px' } },
                        React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '2.5px', display: 'block', marginBottom: '12px' } }, 'COMMERCIAL MATRIX'),
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.6rem', fontWeight: '900', margin: '0 0 15px 0', letterSpacing: '-0.5px' } }, 'Service Tiers & Pricing Specs'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', lineHeight: '1.6', margin: '0' } }, 'Transparent financial models scaled precisely for engineering parameters, optimization audits, and high-performance monetization setups.')
                    ),

                    // ==========================================
                    // 💻 SECTION 1: CUSTOM CODE BASE
                    // ==========================================
                    React.createElement('div', { className: 'catalog-suite-wrapper' },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#00f2fe' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'Custom Code-Base Architectures')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic Code (50K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-code' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / ESSENTIALS'),
                                        React.createElement('span', { style: { color: '#00f2fe', background: 'rgba(0, 242, 254, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '50,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Core React Core Infrastructure Setup'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Fully Responsive UI Layout'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Production Repository Deployment')
                                )
                            ),

                            // Standard Code (100K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-code', style: { borderColor: 'rgba(0, 242, 254, 0.15)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / SCALED SYSTEM'),
                                        React.createElement('span', { style: { color: '#00f2fe', background: 'rgba(0, 242, 254, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '100,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Full Next.js SSR Framework Ecosystem'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Relational/NoSQL Database Mapping'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Centralized API Endpoints Integration')
                                )
                            ),

                            // Premium Code (200K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-code' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / ENTERPRISE MAP'),
                                        React.createElement('span', { style: { color: '#00f2fe', background: 'rgba(0, 242, 254, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '200,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Enterprise Serverless Infrastructure'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Multi-Node Database Real-Time Sync'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f2fe' } }, '✦'), 'Bespoke Custom Logic Rendering Layers')
                                )
                            )
                        )
                    ),

                    // ==========================================
                    // 🌸 SECTION 2: WORDPRESS SYSTEMS
                    // ==========================================
                    React.createElement('div', { className: 'catalog-suite-wrapper' },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#ff0080' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'WordPress Ecosystem Deployments')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic WordPress (35K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / SYSTEM MAPPING'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '35,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Bespoke Corporate Layout Mapping'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Essential Core Theme Configuration'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Primary Security Plugin Tuning')
                                )
                            ),

                            // Standard WordPress (75K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp', style: { borderColor: 'rgba(255, 0, 128, 0.15)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / BUSINESS EDGE'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '75,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Complete Commercial Business Portal'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Advanced Structural Speed-Cache Controls'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Multi-Tier CRM Contact Routing')
                                )
                            ),

                            // Premium WordPress (150K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / HIGH-VOLUME SHOP'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '150,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Enterprise WooCommerce Integration'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Headless Content Delivery Tuning'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), 'Bespoke Block Modifier Optimization')
                                )
                            )
                        )
                    ),
                    React.createElement('div', { className: 'catalog-suite-wrapper' },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#ff0080' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'Portfolio Website Deployments')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic Portfolio (15K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / PERSONAL BRAND'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '15,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Elegant Single-Page Portfolio'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Responsive Layout & Mobile Tuning'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Direct Contact Form & Social Links')
                                )
                            ),

                            // Standard Portfolio (25K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp', style: { borderColor: 'rgba(255, 0, 128, 0.15)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / PRO SHOWCASE'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '25,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Multi-Page Dynamic Portfolio'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Interactive Project Showcase & Gallery'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Speed Optimization & On-Page SEO')
                                )
                            ),

                            // Premium Portfolio (40K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / CREATIVE SUITE'),
                                        React.createElement('span', { style: { color: '#ff0080', background: 'rgba(255, 0, 128, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '40,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Custom Motion & Glassmorphism UI'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Dynamic Case Studies & CMS Support'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ff0080' } }, '✦'), ' Advanced Performance & Analytics Tuning')
                                )
                            )
                        )
                    ),
                    React.createElement('div', { className: 'catalog-suite-wrapper' },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#00f0ff' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'Shopify Ecosystem Deployments')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic Shopify (25K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / LAUNCHPAD STORE'),
                                        React.createElement('span', { style: { color: '#00f0ff', background: 'rgba(0, 240, 255, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '25,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Official Free Theme Setup & Customization'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Up to 15 Products Upload & Collection Setup'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Payment Gateway & Shipping Rates Config')
                                )
                            ),

                            // Standard Shopify (50K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp', style: { borderColor: 'rgba(0, 240, 255, 0.25)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / COMMERCE GROWTH'),
                                        React.createElement('span', { style: { color: '#00f0ff', background: 'rgba(0, 240, 255, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '50,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Premium Theme Customization & Branding'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Essential Apps Integration (Reviews, Upsell, WhatsApp)'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Automated Abandoned Cart & Email Recovery Setup')
                                )
                            ),

                            // Premium Shopify (90K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-wp' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / SCALE ENTERPRISE'),
                                        React.createElement('span', { style: { color: '#00f0ff', background: 'rgba(0, 240, 255, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '90,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Liquid Theme Modifications & Custom Sections'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Custom Conversion Optimization & Speed Tuning'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00f0ff' } }, '✦'), ' Advanced Analytics, Pixel Setup & ERP/Inventory Routing')
                                )
                            )
                        )
                    ),
                    // ==========================================
                    // ✳️ SECTION 3: TECHNICAL SEO
                    // ==========================================
                    React.createElement('div', { className: 'catalog-suite-wrapper' },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#00e28c' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'Technical SEO Optimizations')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic SEO (15K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-seo' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / STRUCTURE'),
                                        React.createElement('span', { style: { color: '#00e28c', background: 'rgba(0, 224, 140, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '15,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'On-Page HTML Tagging Structure Setup'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Metadata Optimization & Architecture Audit'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Search Console & Sitemap Mapping')
                                )
                            ),

                            // Standard SEO (30K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-seo', style: { borderColor: 'rgba(0, 224, 140, 0.15)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / RANK ACCELERATION'),
                                        React.createElement('span', { style: { color: '#00e28c', background: 'rgba(0, 224, 140, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '30,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Deep Structural Technical Auditing'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Competitor Keyword Gap Indexing'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Core Web Vitals & Speed Repair Arrays')
                                )
                            ),

                            // Premium SEO (50K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-seo' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / DOMINANCE'),
                                        React.createElement('span', { style: { color: '#00e28c', background: 'rgba(0, 224, 140, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '50,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Programmatic SEO Framework Scaling'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Systemic Topical Cluster Workflow Mapping'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#00e28c' } }, '✦'), 'Backlink Architecture Validation Engines')
                                )
                            )
                        )
                    ),

                    // ==========================================
                    // 💛 SECTION 4: AD NETWORKS
                    // ==========================================
                    React.createElement('div', { className: 'catalog-suite-wrapper', style: { marginBottom: '0' } },
                        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '15px' } },
                            React.createElement('span', { style: { width: '6px', height: '18px', borderRadius: '2px', background: '#ffbd2e' } }),
                            React.createElement('h3', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: '800', margin: '0' } }, 'Ad Monetization & Yield Scaling')
                        ),
                        React.createElement('div', { className: 'tier-responsive-grid' },

                            // Basic Ads (10K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-ads' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '01 / SLOTS CONFIG'),
                                        React.createElement('span', { style: { color: '#ffbd2e', background: 'rgba(255, 189, 46, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'BASIC')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '10,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Standard Ad Unit Placement Mapping'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Basic Script Tracking Ingestion Layers'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Performance Integration Config Tuning')
                                )
                            ),

                            // Standard Ads (20K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-ads', style: { borderColor: 'rgba(255, 189, 46, 0.15)' } },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '02 / YIELD OPTIMIZATION'),
                                        React.createElement('span', { style: { color: '#ffbd2e', background: 'rgba(255, 189, 46, 0.15)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'STANDARD')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '20,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'High-Yield Dynamic Monetization Layouts'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Optimized Script Delivery Infrastructure'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Primary Anti-Block Delivery Hooks Setup')
                                )
                            ),

                            // Premium Ads (35K)
                            React.createElement('div', { className: 'premium-suite-card card-suite-ads' },
                                React.createElement('div', null,
                                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' } }, '03 / REVENUE ALGORITHMS'),
                                        React.createElement('span', { style: { color: '#ffbd2e', background: 'rgba(255, 189, 46, 0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' } }, 'PREMIUM')
                                    ),
                                    React.createElement('div', { style: { margin: '25px 0 15px 0', display: 'flex', alignItems: 'baseline', gap: '6px' } },
                                        React.createElement('span', { style: { color: '#fff', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' } }, '35,000'),
                                        React.createElement('span', { style: { color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', fontWeight: '600' } }, 'PKR')
                                    ),
                                    React.createElement('div', { style: { height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' } }),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Complex Dynamic Multi-Network Scripts Injection'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Real-Time Algorithmic Yield Triggers Setup'),
                                    React.createElement('div', { className: 'suite-feature-item' }, React.createElement('span', { style: { color: '#ffbd2e' } }, '✦'), 'Absolute Code Execution Tuning & Script Audits')
                                )
                            )
                        )
                    )
                ),
                // 🏷️ 7. APEX CODE HYPER-GLOWING STRATEGIC BLUEPRINT MATRIX
                React.createElement('div', {
                    style: {
                        width: '100%',
                        maxWidth: '1140px',
                        marginTop: '60px',
                        padding: '60px 20px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        position: 'relative',
                        textAlign: 'left'
                    }
                },
                    // Advanced Neon Glow Engine Injected Into CSS Styles
                    React.createElement('style', null, `
                    .blueprint-responsive-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
                        gap: 32px;
                        margin-top: 40px;
                    }
                    .blueprint-detailed-card {
                        background: linear-gradient(180deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0.002) 100%);
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 28px;
                        padding: 45px 35px;
                        backdrop-filter: blur(30px);
                        -webkit-backdrop-filter: blur(30px);
                        transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                        position: relative;
                        box-shadow: inset 0 1px 2px rgba(255,255,255,0.02);
                    }
                    
                    /* ⚡ Pure Ambient Glow Transitions */
                    .glow-engineering:hover {
                        transform: translateY(-10px);
                        border-color: rgba(0, 242, 254, 0.5) !important;
                        box-shadow: 0 40px 90px rgba(0, 242, 254, 0.18), inset 0 1px 4px rgba(0, 242, 254, 0.2) !important;
                    }
                    .glow-optimization:hover {
                        transform: translateY(-10px);
                        border-color: rgba(0, 224, 140, 0.5) !important;
                        box-shadow: 0 40px 90px rgba(0, 224, 140, 0.18), inset 0 1px 4px rgba(0, 224, 140, 0.2) !important;
                    }
                    .glow-monetization:hover {
                        transform: translateY(-10px);
                        border-color: rgba(255, 189, 46, 0.5) !important;
                        box-shadow: 0 40px 90px rgba(255, 189, 46, 0.18), inset 0 1px 4px rgba(255, 189, 46, 0.2) !important;
                    }

                    .blueprint-tag {
                        font-family: monospace;
                        font-size: 0.72rem;
                        font-weight: 700;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                        display: block;
                        margin-bottom: 20px;
                    }
                    .blueprint-heading {
                        color: #fff;
                        font-size: 1.45rem;
                        font-weight: 800;
                        margin: 0 0 20px 0;
                        letter-spacing: -0.3px;
                        line-height: 1.3;
                        transition: text-shadow 0.4s ease;
                    }
                    
                    /* Header Text Shadows on Card Hover */
                    .glow-engineering:hover .blueprint-heading { text-shadow: 0 0 20px rgba(0, 242, 254, 0.4); }
                    .glow-optimization:hover .blueprint-heading { text-shadow: 0 0 20px rgba(0, 224, 140, 0.4); }
                    .glow-monetization:hover .blueprint-heading { text-shadow: 0 0 20px rgba(255, 189, 46, 0.4); }

                    .blueprint-body-text {
                        color: rgba(255, 255, 255, 0.45);
                        font-size: 0.95rem;
                        line-height: 1.7;
                        margin-bottom: 25px;
                        text-align: justify;
                    }
                    .blueprint-divider {
                        height: 1px;
                        margin: 25px 0;
                    }
                    .blueprint-bullet-point {
                        font-size: 0.88rem;
                        color: rgba(255, 255, 255, 0.65);
                        margin-bottom: 12px;
                        display: flex;
                        gap: 12px;
                        line-height: 1.5;
                    }
                `),

                    // Section Header Block
                    React.createElement('div', { style: { maxWidth: '800px' } },
                        React.createElement('span', { style: { color: '#00f2fe', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '2.5px', display: 'block', marginBottom: '12px', textShadow: '0 0 10px rgba(0,242,254,0.3)' } }, 'SYSTEM OVERVIEW'),
                        React.createElement('h2', { style: { color: '#fff', fontSize: '2.4rem', fontWeight: '900', margin: '0 0 15px 0', letterSpacing: '-0.5px' } }, 'Our Operational Ecosystem'),
                        React.createElement('p', { style: { color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', lineHeight: '1.6', margin: '0' } }, 'An in-depth look into the architectural standards, technical search parameters, and complex data models engineered by Apex Code to accelerate your digital workspace.')
                    ),

                    // 3-Column Detailed Long Cards Grid
                    React.createElement('div', { className: 'blueprint-responsive-grid' },

                        // 📘 CARD 1: ARCHITECTURAL ENGINEERING (Cyan Glow Theme)
                        React.createElement('div', { className: 'blueprint-detailed-card glow-engineering' },
                            React.createElement('span', { className: 'blueprint-tag', style: { color: '#00f2fe', textShadow: '0 0 8px rgba(0,242,254,0.3)' } }, '[ NODE-01 // ENGINEERING ]'),
                            React.createElement('h3', { className: 'blueprint-heading' }, 'Next-Gen Structural Frameworks & Full-Stack Core Buildups'),
                            React.createElement('p', { className: 'blueprint-body-text' },
                                'We specialize in building cutting-edge web environments using raw custom architectures like React and highly scalable Next.js servers, alongside traditional rapid-deployment WordPress ecosystems. Every digital pipeline is mapped out to prevent server-side blockages, ensuring that codebase layouts execute flawlessly under high concurrent visitor volumes. By standardizing clean component structures, modular hooks, and atomic code separation, our solutions offer exceptional performance metrics that significantly outpace off-the-shelf templates.'
                            ),
                            React.createElement('div', { className: 'blueprint-divider', style: { background: 'linear-gradient(90deg, rgba(0,242,254,0.2) 0%, rgba(255,255,255,0) 100%)' } }),
                            React.createElement('div', null,
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00f2fe', textShadow: '0 0 8px #00f2fe' } }, '✓'),
                                    'State-of-the-art rendering cycles via incremental static generation.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00f2fe', textShadow: '0 0 8px #00f2fe' } }, '✓'),
                                    'Optimized repository controls linked seamlessly to production branch servers.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00f2fe', textShadow: '0 0 8px #00f2fe' } }, '✓'),
                                    'Strict code audits preventing structural regressions and logic loops.'
                                )
                            )
                        ),

                        // 📘 CARD 2: SEARCH ENGINE DOMINANCE (Emerald Glow Theme)
                        React.createElement('div', { className: 'blueprint-detailed-card glow-optimization' },
                            React.createElement('span', { className: 'blueprint-tag', style: { color: '#00e28c', textShadow: '0 0 8px rgba(0,224,140,0.3)' } }, '[ NODE-02 // OPTIMIZATION ]'),
                            React.createElement('h3', { className: 'blueprint-heading' }, 'Programmatic SEO Frameworks & Deep Technical Visibility'),
                            React.createElement('p', { className: 'blueprint-body-text' },
                                'Visibility is a structural science, not a guessing game. Our systems look beyond simple keyword insertion to focus deeply on programmatic layouts, data structures, and the refinement of Core Web Vitals. We construct dense topical clusters and advanced index hierarchies that map directly to search engines’ crawling algorithms. This technical foundation guarantees that every page asset ranks efficiently, loads at rapid speeds, and maintains its search engine authority across volatile market updates.'
                            ),
                            React.createElement('div', { className: 'blueprint-divider', style: { background: 'linear-gradient(90deg, rgba(0,224,140,0.2) 0%, rgba(255,255,255,0) 100%)' } }),
                            React.createElement('div', null,
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00e28c', textShadow: '0 0 8px #00e28c' } }, '✓'),
                                    'Advanced technical audits mapping exact semantic schema networks.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00e28c', textShadow: '0 0 8px #00e28c' } }, '✓'),
                                    'Programmatic content scaling optimized for structural discovery.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#00e28c', textShadow: '0 0 8px #00e28c' } }, '✓'),
                                    'Comprehensive tracking setups monitoring search visibility spikes.'
                                )
                            )
                        ),

                        // 📘 CARD 3: AD MONETIZATION OPERATIONS (Amber Glow Theme)
                        React.createElement('div', { className: 'blueprint-detailed-card glow-monetization' },
                            React.createElement('span', { className: 'blueprint-tag', style: { color: '#ffbd2e', textShadow: '0 0 8px rgba(255,189,46,0.3)' } }, '[ NODE-03 // MONETIZATION ]'),
                            React.createElement('h3', { className: 'blueprint-heading' }, 'Algorithmic Yield Optimization & Revenue Scaling Architectures'),
                            React.createElement('p', { className: 'blueprint-body-text' },
                                'Maximizing platform revenue requires sophisticated script engineering. We implement advanced ad placement strategies tailored to retain maximum user engagement while generating high CPM returns across active ad networks. By deploying lightweight, non-blocking delivery workflows and asynchronous loading wrappers, we prevent layout displacement. This keeps your web asset running smoothly, bypasses basic ad-blocking tools, and preserves optimal speed metrics.'
                            ),
                            React.createElement('div', { className: 'blueprint-divider', style: { background: 'linear-gradient(90deg, rgba(255,189,46,0.2) 0%, rgba(255,255,255,0) 100%)' } }),
                            React.createElement('div', null,
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#ffbd2e', textShadow: '0 0 8px #ffbd2e' } }, '✓'),
                                    'High-CPM network setup prioritizing native yield generation.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#ffbd2e', textShadow: '0 0 8px #ffbd2e' } }, '✓'),
                                    'Asynchronous delivery layers engineered for zero rendering delays.'
                                ),
                                React.createElement('div', { className: 'blueprint-bullet-point' },
                                    React.createElement('span', { style: { color: '#ffbd2e', textShadow: '0 0 8px #ffbd2e' } }, '✓'),
                                    'Anti-block network mechanisms safeguarding continuous script revenue.'
                                )
                            )
                        )

                    )

                ),
                React.createElement(TopFAQSection, null),

                

                // 🏷️ 8. APEX CODE ULTRALUXE BORDERLESS GRID CTA (Vercel/Stripe Style)
                React.createElement('div', {
                    style: {
                        width: '100%',
                        maxWidth: '1140px',
                        marginTop: '80px',
                        padding: '20px',
                        position: 'relative',
                        textAlign: 'center'
                    }
                },
                    // Advanced Structural Design Engine - Grid & Cosmic Blurs
                    React.createElement('style', null, `
                    .apex-ultraluxe-section {
                        position: relative;
                        padding: 90px 40px;
                        /* Infinite Technical Grid Matrix */
                        background-image: 
                            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
                        background-size: 50px 50px;
                        background-position: center top;
                        border-radius: 40px;
                        overflow: hidden;
                    }
                    
                    /* Background Fade-Out Mask so the grid blends beautifully */
                    .apex-ultraluxe-section::after {
                        content: '';
                        position: absolute;
                        inset: 0;
                        background: radial-gradient(circle at 50% 50%, transparent 20%, rgba(10, 10, 12, 0.95) 100%);
                        pointer-events: none;
                    }
                    
                    /* 🌌 Floating Dark Core Eclipse Glow */
                    .apex-eclipse-core {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 500px;
                        height: 350px;
                        background: radial-gradient(circle, rgba(0, 242, 254, 0.15) 0%, rgba(79, 172, 254, 0.03) 60%, transparent 100%);
                        filter: blur(80px);
                        pointer-events: none;
                        z-index: 1;
                        animation: shiftGlow 10s infinite ease-in-out;
                    }

                    @keyframes shiftGlow {
                        0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
                        50% { transform: translate(-50%, -45%) scale(1.15); opacity: 1; }
                    }

                    /* High-Contrast Cosmic Headings */
                    .apex-cosmic-heading {
                        font-size: 3rem;
                        font-weight: 900;
                        letter-spacing: -1.8px;
                        line-height: 1.1;
                        margin-bottom: 24px;
                        background: linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.45) 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        position: relative;
                        z-index: 2;
                    }

                    @media (max-width: 768px) {
                        .apex-cosmic-heading { font-size: 2.2rem; }
                    }

                    /* 💊 Luxury Borderless Capsule Interaction */
                    .apex-capsule-btn {
                        background: rgba(255, 255, 255, 0.03);
                        color: #fff;
                        font-size: 0.95rem;
                        font-weight: 700;
                        padding: 15px 38px;
                        border-radius: 100px;
                        border: 1px solid rgba(255, 255, 255, 0.08);
                        cursor: pointer;
                        position: relative;
                        z-index: 2;
                        overflow: hidden;
                        display: inline-flex;
                        align-items: center;
                        gap: 12px;
                        transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255,255,255,0.05);
                    }

                    /* Micro Solid Glow Fill Layer */
                    .apex-capsule-btn::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        background: linear-gradient(90deg, #00f2fe, #4facfe);
                        opacity: 0;
                        z-index: -1;
                        transition: opacity 0.4s ease;
                    }

                    .apex-capsule-btn:hover {
                        color: #000;
                        border-color: #00f2fe;
                        box-shadow: 0 0 40px rgba(0, 242, 254, 0.5), 0 15px 30px rgba(0,0,0,0.3);
                        transform: translateY(-3px);
                    }

                    .apex-capsule-btn:hover::before {
                        opacity: 1;
                    }

                    .apex-capsule-btn:hover .apex-arrow {
                        transform: translateX(4px);
                        color: #000;
                    }

                    .apex-luxury-desc {
                        color: rgba(255, 255, 255, 0.45);
                        font-size: 1.05rem;
                        max-width: 620px;
                        line-height: 1.7;
                        margin: 0 auto 40px auto;
                        position: relative;
                        z-index: 2;
                        letter-spacing: -0.1px;
                    }

                    .apex-status-line {
                        font-family: monospace;
                        font-size: 0.7rem;
                        font-weight: 700;
                        color: rgba(255, 255, 255, 0.3);
                        letter-spacing: 4px;
                        text-transform: uppercase;
                        margin-bottom: 24px;
                        position: relative;
                        z-index: 2;
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                    }
                    .apex-status-dot {
                        width: 5px;
                        height: 5px;
                        background: #00f2fe;
                        border-radius: 50%;
                        box-shadow: 0 0 8px #00f2fe;
                    }
                `),

                    // Core Infinite Section Matrix
                    React.createElement('div', { className: 'apex-ultraluxe-section' },

                        // Ambient Core Light Engine
                        React.createElement('div', { className: 'apex-eclipse-core' }),

                        // Technical Status Indicator
                        React.createElement('div', { className: 'apex-status-line' },
                            React.createElement('span', { className: 'apex-status-dot' }),
                            'System Connection Ready'
                        ),

                        // Fluid Cosmic Heading
                        React.createElement('h3', { className: 'apex-cosmic-heading' }, 'Let’s Build Something Iconic.'),

                        // High-End Balanced Description
                        React.createElement('p', { className: 'apex-luxury-desc' },
                            'Step into the next phase of digital scale. Partner with Apex Code to turn complex architectural layouts and advanced monetization models into seamless production realities.'
                        ),

                        // Interactive Capsule Button
                        // Interactive Capsule Button
                        React.createElement('button', {
                            onClick: toServices,
                            className: 'apex-capsule-btn'
                        },
                            'Explore Services',
                            React.createElement('span', {
                                className: 'apex-arrow'
                            }, '➔')
                        )
                    )
                )
            )
        );
    }


    // 3. Footer Element
    // 3. Footer Element (Premium Style)
    const footerElement = React.createElement(
        'footer',
        { className: 'footer-premium' },

        // Footer Top Section (3 Columns)
        React.createElement('div', { className: 'footer-top' },

            // Column 1: Website Name & Detail
            React.createElement('div', {
                className: 'footer-brand',
                style: {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center', // Horizontal centering
                    textAlign: 'center'   // Text centering
                }
            },
                // CSS Keyframe Animation Injector
                React.createElement('style', null, `
        @keyframes logoFloatGlow {
            0% {
                transform: translateY(0px) scale(1);
                box-shadow: 0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(255, 0, 128, 0.2);
                border-color: rgba(0, 242, 254, 0.5);
            }
            50% {
                transform: translateY(-8px) scale(1.03);
                box-shadow: 0 0 28px rgba(0, 242, 254, 0.6), 0 0 45px rgba(255, 0, 128, 0.4);
                border-color: rgba(255, 0, 128, 0.8);
            }
            100% {
                transform: translateY(0px) scale(1);
                box-shadow: 0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(255, 0, 128, 0.2);
                border-color: rgba(0, 242, 254, 0.5);
            }
        }
        .animated-footer-logo:hover {
            animation-play-state: paused;
            transform: scale(1.1) rotate(2deg) !important;
            box-shadow: 0 0 40px rgba(0, 242, 254, 0.8), 0 0 60px rgba(255, 0, 128, 0.6) !important;
        }
    `),

                React.createElement('h2', { className: 'footer-logo-text' }, 'Apex Code'),
                React.createElement('p', { className: 'footer-desc' },
                    'Empowering the digital world with cutting-edge Software Engineering, Web Development, and innovative tech solutions.'
                ),

                // 🎨 CENTERED ANIMATED LOGO CONTAINER
                React.createElement('div', {
                    style: {
                        marginTop: '25px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '100%'
                    }
                },
                    React.createElement('img', {
                        src: 'header.jpeg',
                        alt: 'Apex Code Logo',
                        className: 'animated-footer-logo',
                        style: {
                            width: '85px',
                            height: '85px',
                            objectFit: 'cover',
                            borderRadius: '50%', // Circular premium badge
                            border: '2px solid rgba(0, 242, 254, 0.5)',
                            animation: 'logoFloatGlow 4s ease-in-out infinite', // Floating & Glowing loop
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            cursor: 'pointer'
                        }
                    })
                )
            ),

            // Column 2: Nav Links
            React.createElement('div', { className: 'footer-nav' },
                React.createElement('h3', { className: 'footer-heading' }, 'Quick Links'),
                React.createElement('ul', { className: 'footer-list' },
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toHome }, 'Home')),
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toServices }, 'Services')),
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toPortfolio }, 'Portfolio')),
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toWebsitesForSale }, 'Website for Sale')),
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toAvailableJobs }, 'Available Job'))
                )
            ),

            // Column 3: Contact & Legal (UPDATED SECTION)
            // 🛠️ SERVICES FOOTER COLUMN
            React.createElement('div', { className: 'footer-nav' },
                React.createElement('h3', { className: 'footer-heading' }, 'Services'),
                React.createElement('ul', { className: 'footer-list' },
                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); toPlans(e); window.scrollTo(0, 0); }
                    }, 'Code Development')),

                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); toWpPlans(e); window.scrollTo(0, 0); }
                    }, 'WordPress Development')),

                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); toSeoPlans(e); window.scrollTo(0, 0); }
                    }, 'SEO Optimization')),

                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); toPortfolioPlans(e); window.scrollTo(0, 0); }
                    }, 'Portfolio Showcase')),

                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); toAdsPlans(e); window.scrollTo(0, 0); }
                    }, 'Ads Placement')),

                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); setCurrentPage('contact-form'); window.scrollTo(0, 0); }
                    }, 'Shopify Solutions'))
                )
            ),

            // ⚖️ CONTACT & LEGAL COLUMN (APKA EXISTING CODE)
            React.createElement('div', { className: 'footer-nav' },
                React.createElement('h3', { className: 'footer-heading' }, 'Contact & Legal'),
                React.createElement('ul', { className: 'footer-list' },
                    // Privacy Policy
                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); setCurrentPage('privacy-policy'); window.scrollTo(0, 0); }
                    }, 'Privacy Policy')),

                    // Terms & Conditions
                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); setCurrentPage('terms-conditions'); window.scrollTo(0, 0); }
                    }, 'Terms & Conditions')),

                    // Contact Us
                    React.createElement('li', null, React.createElement('a', { href: '#', onClick: toContactUs }, 'Contact Us')),

                    // About Us
                    React.createElement('li', null, React.createElement('a', {
                        href: '#',
                        onClick: (e) => { e.preventDefault(); setCurrentPage('about-us'); window.scrollTo(0, 0); }
                    }, 'About Us'))
                ),

                // 🛠️ ADMIN CONTROLS SECTION
                isAdminLoggedIn ? React.createElement('div', {
                    style: {
                        marginTop: '30px',
                        paddingTop: '20px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        width: '100%'
                    }
                },
                    // Section Sub-heading
                    React.createElement('h3', {
                        style: {
                            color: 'rgba(255, 255, 255, 0.7)',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            marginBottom: '16px',
                            letterSpacing: '0.5px',
                            textAlign: 'left',
                            paddingLeft: '4px'
                        }
                    }, '🛠️ Admin Controls'),

                    // 1️⃣ UPLOAD FILES BUTTON
                    React.createElement('button', {
                        onClick: toUploadPage,
                        className: 'card-btn',
                        style: {
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            width: '100%', marginBottom: '14px', padding: '12px', fontSize: '0.9rem', fontWeight: '600',
                            color: '#00f2fe', background: 'linear-gradient(90deg, rgba(0, 242, 254, 0.12), rgba(0, 242, 254, 0.02))',
                            border: '1px solid rgba(0, 242, 254, 0.35)', borderRadius: '14px', cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(0, 242, 254, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                        }
                    }, 'Upload Panel 📁'),

                    // 2️⃣ UPDATE PASSWORD BUTTON
                    React.createElement('button', {
                        onClick: toUpdatePassword,
                        className: 'card-btn',
                        style: {
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            width: '100%', marginBottom: '14px', padding: '12px', fontSize: '0.9rem', fontWeight: '600',
                            color: '#ff0080', background: 'linear-gradient(90deg, rgba(255, 0, 128, 0.12), rgba(255, 0, 128, 0.02))',
                            border: '1px solid rgba(255, 0, 128, 0.35)', borderRadius: '14px', cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(255, 0, 128, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                        }
                    }, 'Update Password 🔑'),

                    // 👥 EMPLOYEE LIST BUTTON
                    React.createElement('button', {
                        onClick: toEmployeeList,
                        className: 'card-btn',
                        style: {
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            width: '100%', marginBottom: '14px', padding: '12px', fontSize: '0.9rem', fontWeight: '600',
                            color: '#00e28c', background: 'linear-gradient(90deg, rgba(0, 224, 140, 0.12), rgba(0, 224, 140, 0.02))',
                            border: '1px solid rgba(0, 224, 140, 0.35)', borderRadius: '14px', cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(0, 224, 140, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                        }
                    }, 'Employee List 👥'),

                    // 3️⃣ LOGOUT BUTTON
                    React.createElement('button', {
                        onClick: handleLogout,
                        className: 'card-btn',
                        style: {
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            width: '100%', padding: '12px', fontSize: '0.9rem', fontWeight: '600',
                            color: '#ff3366', background: 'linear-gradient(90deg, rgba(255, 51, 102, 0.12), rgba(255, 51, 102, 0.02))',
                            border: '1px solid rgba(255, 51, 102, 0.35)', borderRadius: '14px', cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(255, 51, 102, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                        }
                    }, 'Logout 🚪')
                ) : null
            )
        ),

        // Footer Bottom Section: Animated Copyright
        // Footer Bottom Section: Premium Social Media Icons & Animated Copyright
        React.createElement('div', {
            className: 'footer-bottom',
            style: {
                position: 'relative',
                zIndex: '10',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%'
            }
        },

            // 🎨 CSS For Premium Minimalistic Responsive Buttons
            React.createElement('style', {
                dangerouslySetInnerHTML: {
                    __html: `
                    .premium-social-container {
                        display: flex; 
                        justify-content: center; 
                        gap: 20px; 
                        margin-bottom: 25px; 
                        flex-wrap: wrap;
                        width: 100%;
                    }
                    .social-btn {
                        display: flex; 
                        align-items: center; 
                        justify-content: center;
                        width: 48px; 
                        height: 48px; 
                        border-radius: 50%;
                        background: rgba(255, 255, 255, 0.05); 
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        color: rgba(255, 255, 255, 0.8); 
                        text-decoration: none;
                        transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                        backdrop-filter: blur(10px);
                        -webkit-backdrop-filter: blur(10px);
                    }
                    .social-btn svg {
                        width: 20px; 
                        height: 20px; 
                        fill: currentColor;
                        transition: transform 0.3s ease;
                    }
                    
                    /* Premium Hover Effects (No text glow, only solid button transitions) */
                    .social-btn:hover { 
                        color: #ffffff; 
                        transform: translateY(-5px); 
                        border-color: transparent;
                    }
                    .social-btn:hover svg {
                        transform: scale(1.1);
                    }
                    
                    .social-btn.fb:hover { background: #1877F2; }
                    .social-btn.ig:hover { background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); }
                    .social-btn.th:hover { background: #000000; border: 1px solid rgba(255, 255, 255, 0.2); }
                    .social-btn.li:hover { background: #0A66C2; }

                    /* Mobile Optimization */
                    @media (max-width: 600px) {
                        .premium-social-container { 
                            gap: 14px; 
                            margin-bottom: 20px; 
                        }
                        .social-btn { 
                            width: 42px; 
                            height: 42px; 
                        }
                        .social-btn svg { 
                            width: 18px; 
                            height: 18px; 
                        }
                    }
                `}
            }),

            // 🌐 PREMIUM SOCIAL MEDIA ICONS SECTION
            React.createElement('div', { className: 'premium-social-container' },

                // Facebook
                React.createElement('a', {
                    href: 'https://www.facebook.com/share/1SdJG6FCo5/', // <-- Apna Link Dalein
                    target: '_blank', rel: 'noopener noreferrer',
                    className: 'social-btn fb', 'aria-label': 'Facebook'
                },
                    React.createElement('svg', { viewBox: '0 0 24 24' },
                        React.createElement('path', { d: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z' })
                    )
                ),

                // Instagram
                React.createElement('a', {
                    href: 'https://www.instagram.com/apex.code_?igsh=MWk2ZjdqaXpkaG5wNg==', // <-- Apna Link Dalein
                    target: '_blank', rel: 'noopener noreferrer',
                    className: 'social-btn ig', 'aria-label': 'Instagram'
                },
                    React.createElement('svg', { viewBox: '0 0 24 24' },
                        React.createElement('path', { d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' })
                    )
                ),

                // Threads
                React.createElement('a', {
                    href: 'https://www.threads.com/@apex.code_', // <-- Apna Link Yahan Dalein
                    target: '_blank', rel: 'noopener noreferrer',
                    className: 'social-btn th', 'aria-label': 'Threads'
                },
                    React.createElement('svg', { viewBox: '0 0 24 24' },
                        React.createElement('path', { d: 'M18.32 12.7c-.12 3.32-1.74 5.38-4.59 5.38-1.57 0-2.85-.71-3.32-1.85-.14-.35-.22-.73-.22-1.12V10.1c0-.4.08-.77.22-1.12.47-1.14 1.75-1.85 3.32-1.85 2.86 0 4.47 2.06 4.59 5.38zM24 12c0-6.63-5.37-12-12-12S0 5.37 0 12s5.37 12 12 12c3.06 0 5.86-1.14 8-3.03l-1.58-1.47C16.81 21.04 14.53 21.8 12 21.8c-5.41 0-9.8-4.39-9.8-9.8S6.59 2.2 12 2.2s9.8 4.39 9.8 9.8c0 1.95-.53 3.49-1.57 4.5-.83.81-1.97 1.25-3.23 1.25-1.57 0-2.73-.77-3.13-2.07l-.02-.05c1.43-.8 2.37-2.31 2.37-4.13v-1.1c0-2.92-2.13-5.06-5.22-5.06-3.1 0-5.22 2.14-5.22 5.06v5.02c0 2.92 2.13 5.06 5.22 5.06 1.7 0 3.16-.65 4.14-1.82 1.5 1.29 3.48 1.96 5.66 1.96 1.83 0 3.51-.61 4.79-1.75C23.23 16.71 24 14.61 24 12z' })
                    )
                ),

                // LinkedIn
                React.createElement('a', {
                    href: 'https://www.linkedin.com/company/apex-code/', // <-- Apna Link Yahan Dalein
                    target: '_blank', rel: 'noopener noreferrer',
                    className: 'social-btn li', 'aria-label': 'LinkedIn'
                },
                    React.createElement('svg', { viewBox: '0 0 24 24' },
                        React.createElement('path', { d: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' })
                    )
                )
            ),

            // Copyright Text
            React.createElement('p', { className: 'copyright-animated' },
                `Copyright © ${currentYear} Apex Code. All rights reserved.`
            )
        )
    );
    // 🏠 ✨ HYPER-GLOWING NEON "BACK TO HOME" BUTTON (Home Page Chor Kar Sab Per Ayega)
    // Condition: Agar currentPage 'home' NAHI hai, toh hi button dikhao, warna null (kuch mat dikhao)
    const backToHomeBtn = currentPage !== 'home' ? React.createElement('div', {
        style: {
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            margin: '35px 0 55px 0', // Main content aur footer ke beech ka balanced gap
        }
    },
        React.createElement('button', {
            onClick: () => setCurrentPage('home'), // Home page par redirect karega
            className: 'card-btn',
            style: {
                padding: '14px 36px',           // Premium capsule size breathing space
                borderRadius: '50px',           // Sleek Pill/Capsule Shape
                fontSize: '0.88rem',
                fontWeight: '800',              // Bold cinematic weight
                letterSpacing: '1.5px',         // Premium tracking
                textTransform: 'uppercase',     // Clean modern look
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxSizing: 'border-box',

                // 🎆 Fluid Glassmorphic Base
                background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.06) 0%, rgba(255, 0, 128, 0.02) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',

                // ⚡ High-Intensity Cyan Neon Border
                border: '1px solid rgba(0, 242, 254, 0.55)',
                color: '#00f2fe',               // Electric cyan text

                // 🔮 MULTI-LAYERED NEON AURA EMISSION (Jo real neon look dega)
                boxShadow: '0 0 15px rgba(0, 242, 254, 0.35), 0 0 35px rgba(0, 242, 254, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
                filter: 'drop-shadow(0 4px 10px rgba(0, 242, 254, 0.4)) drop-shadow(0 12px 30px rgba(255, 0, 128, 0.25))'
            },
            onClick: () => setCurrentPage('home')
        },
            React.createElement('span', { style: { filter: 'drop-shadow(0 0 4px #00f2fe)' } }, 'Back to Home')

        )
    ) : null; // ✨ FIX: Agar home page hai to khali (null) rahega

    // Wrapper container jo saare elements return karega (Updated Order)
    return React.createElement(
        'div',
        { className: 'container' },
        headerElement,
        React.createElement(BannerHeaderSection, { banners: banners }),
        mainElement,
        React.createElement(FloatingContactWidget, { key: 'floating-widget' }),
        backToHomeBtn,  // 🔥 Glowing button footer se bilkul pehle load ho raha hai
        footerElement
    );
    // Wrapper container jo saare elements return karega
    return React.createElement(
        'div',
        { className: 'container' },
        headerElement,
        React.createElement(BannerHeaderSection, { key: 'header-banner', banners: banners }),
        mainElement,
        footerElement
    );
};

// HTML ke root ko target karke render karna
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(QuickKitApp));

// React mount hone ke baad skeleton hide karo
const skeletonEl = document.getElementById('skeleton-loader');
if (skeletonEl) {
    skeletonEl.classList.add('skeleton-hide');
    setTimeout(() => skeletonEl.remove(), 400);
}