// ===================================
// 多语言翻译配置
// ===================================

const translations = {
    zh: {
        'nav.services': '服务',
        'nav.initiatives': '项目',
        'nav.insights': '洞察',
        'nav.about': '关于',
        'nav.cta': '联系我们',
        'breadcrumb.home': '首页',
        'breadcrumb.contact': '联系我们',
        'hero.title': '联系我们',
        'hero.subtitle': '新企程集团（Lotusia Group）成立于2014年，总部位于新加坡CBD，是ACRA认证的集会计税务事务所、持牌法定秘书、持牌人力资源服务以及提供企业出海解决方案为一体的综合性国际事务所，公司专注于为出海企业和高净值客户提供企业架构、银行开户、财税咨询、身份规划、资产配置及财富传承等一体化服务。',
        'hero.email': '邮箱',
        'hero.phone': '电话',
        'hero.address': '地址',
        'hero.addressValue': '北京市朝阳区商业街123号',
        'form.title': '获取专业咨询',
        'form.name': '姓名',
        'form.email': '邮箱',
        'form.phone': '电话',
        'form.company': '公司名称',
        'form.service': '感兴趣的服务',
        'form.message': '项目描述',
        'form.submit': '提交咨询',
        'form.note': '提交即表示您同意我们的',
        'form.privacy': '隐私政策',
        'form.namePlaceholder': '请输入您的姓名',
        'form.emailPlaceholder': 'your@email.com',
        'form.phonePlaceholder': '+86 123 4567 8900',
        'form.companyPlaceholder': '请输入公司名称',
        'form.messagePlaceholder': '请简要描述您的需求或项目',
        'form.selectService': '请选择服务类型',
        'form.consulting': '战略咨询',
        'form.technology': '技术解决方案',
        'form.data': '数据分析',
        'form.change': '变革管理',
        'form.other': '其他',
        'services.title': '我们的服务',
        'services.description': '为企业提供全方位的商业解决方案',
        'services.registration.title': '公司注册服务',
        'services.registration.desc': '新加坡、香港、开曼群岛及英属维尔京群岛公司注册',
        'services.banking.title': '银行与金融服务',
        'services.banking.desc': '企业银行账户开设、离岸银行账户及高净值人士私人银行服务',
        'services.ip.title': '知识产权与税务',
        'services.ip.desc': '商标申请、GST申请及税务居民身份申请服务',
        'services.document.title': '文件服务',
        'services.document.desc': '文件合法化、公证服务及专业文件翻译',
        'services.immigration.title': '移民与工作签证',
        'services.immigration.desc': '新加坡公民申请、永久居留权及就业准证申请',
        'services.compliance.title': '合规与会计',
        'services.compliance.desc': '公司年度申报、会计服务及公司变更注销',
        'services.wealth.title': '家族办公室服务',
        'services.wealth.desc': '为家族提供量身定制的综合财富管理解决方案',
        'locations.title': '服务区域',
        'locations.description': '我们在全球主要城市设有办事处，为您提供本地化服务',
        'locations.china': '中国',
        'locations.asia': '亚太',
        'locations.europe': '欧洲',
        'locations.americas': '美洲',
        'locations.beijing': '北京',
        'locations.beijingAddress': '朝阳区商业街123号<br>企业大厦15层',
        'locations.shanghai': '上海',
        'locations.shanghaiAddress': '浦东新区金融街456号<br>国际中心20层',
        'locations.shenzhen': '深圳',
        'locations.shenzhenAddress': '南山区科技园路789号<br>创新大厦12层',
        'locations.singapore': '新加坡',
        'locations.singaporeAddress': 'Marina Bay Financial Centre<br>Tower 1, Level 18',
        'locations.tokyo': '东京',
        'locations.tokyoAddress': 'Shibuya-ku, Shibuya 2-21-1<br>Shibuya Hikarie 25F',
        'locations.london': '伦敦',
        'locations.londonAddress': '1 Canada Square<br>Canary Wharf, E14 5AB',
        'locations.newyork': '纽约',
        'locations.newyorkAddress': '350 Fifth Avenue<br>New York, NY 10118',
        'clients.title': '深受1000+客户与合作伙伴信赖',
        'success.companies': '综合公司',
        'success.offshore': '离岸公司',
        'success.family': '家族办公室',
        'success.odi': 'ODI备案',
        'success.factory': '海外工厂落地',
        'success.identity': '海外身份',
        'cta.title': '立即与我们的专家团队交流',
        'cta.subtitle': '让我们开始行动！',
        'cta.button': '联系我们',
        'fixed.consulting': '咨询费用和流程',
        'fixed.whatsapp': 'WhatsApp',
        'fixed.plan': '获取注册方案',
        'fixed.wechat': '复制微信号',
        'footer.tagline': '通过战略创新和技术卓越，助力企业转型',
        'footer.services': '服务',
        'footer.initiatives': '项目',
        'footer.insights': '洞察',
        'footer.about': '关于我们',
        'footer.familyOffice': '家族办公室服务',
        'footer.citizenship': '新加坡公民申请',
        'footer.taxResidency': '新加坡税务居民申请',
        'footer.privateBanking': '高净值人士私人银行服务',
        'footer.companyReg': '新加坡公司注册',
        'footer.move2sg': 'Move2SG',
        'footer.kyonder': 'K-Yonder',
        'footer.insight1': '全球不确定性下的亚洲经济韧性',
        'footer.insight2': '东南亚数字支付与电商经济的崛起',
        'footer.insight3': '为何加密企业选择新加坡而非美国',
        'footer.insight4': '专家战略顾问助力金融科技增长',
        'footer.insight5': 'Web3时代专业数字资产管理的核心优势',
        'footer.insight6': '家族办公室服务在财富传承中的角色',
        'footer.insight7': '简化外籍人士新加坡PR与公民申请流程',
        'footer.gettingStarted': '入门指南',
        'footer.privacy': '隐私政策',
        'footer.talentNetwork': '加入人才网络',
        'footer.recruitmentPrefix': '请将简历发送至',
        'footer.recruitmentSuffix': '，如有合适机会我们将与您联系。',
        'footer.copyright': 'Copyright © 2014-2024 Lotusia Pte Ltd 新企程. 版权所有。Lotusia Pte Ltd 新企程全面遵守所有适用的本地及国际法规。请注意，Lotusia Pte Ltd 新企程已获得必要豁免，不受特定监管准则约束，相关法规下的保护与义务可能不适用。如需更多信息，请与我们联系。',
    },
    en: {
        'nav.services': 'Services',
        'nav.initiatives': 'Initiatives',
        'nav.insights': 'Insights',
        'nav.about': 'About',
        'nav.cta': 'Contact Us',
        'breadcrumb.home': 'Home',
        'breadcrumb.contact': 'Contact Us',
        'hero.title': 'Contact Us',
        'hero.subtitle': 'Lotusia Group was founded in 2014 with its headquarters in Singapore CBD. It is an ACRA-accredited comprehensive international firm integrating accounting and tax services, licensed corporate secretary, licensed human resources services, and enterprise global expansion solutions. The company focuses on providing integrated services including corporate structuring, bank account opening, tax and financial consulting, identity planning, asset allocation, and wealth succession for outbound enterprises and high-net-worth clients.',
        'hero.email': 'Email',
        'hero.phone': 'Phone',
        'hero.address': 'Address',
        'hero.addressValue': '123 Business Street, Chaoyang District, Beijing',
        'form.title': 'Get Professional Consultation',
        'form.name': 'Name',
        'form.email': 'Email',
        'form.phone': 'Phone',
        'form.company': 'Company Name',
        'form.service': 'Service of Interest',
        'form.message': 'Project Description',
        'form.submit': 'Submit Inquiry',
        'form.note': 'By submitting, you agree to our',
        'form.privacy': 'Privacy Policy',
        'form.namePlaceholder': 'Enter your name',
        'form.emailPlaceholder': 'your@email.com',
        'form.phonePlaceholder': '+1 234 567 8900',
        'form.companyPlaceholder': 'Enter company name',
        'form.messagePlaceholder': 'Briefly describe your needs or project',
        'form.selectService': 'Select service type',
        'form.consulting': 'Strategic Consulting',
        'form.technology': 'Technology Solutions',
        'form.data': 'Data Analytics',
        'form.change': 'Change Management',
        'form.other': 'Other',
        'services.title': 'Our Services',
        'services.description': 'Comprehensive business solutions for enterprises',
        'services.registration.title': 'Company Registration',
        'services.registration.desc': 'Singapore, Hong Kong, Cayman Islands and BVI company registration',
        'services.banking.title': 'Banking & Financial Services',
        'services.banking.desc': 'Corporate bank account opening, offshore banking and private banking for HNWI',
        'services.ip.title': 'IP & Tax Services',
        'services.ip.desc': 'Trademark application, GST registration and tax residency application',
        'services.document.title': 'Document Services',
        'services.document.desc': 'Document legalization, notary services and professional translation',
        'services.immigration.title': 'Immigration & Work Visa',
        'services.immigration.desc': 'Singapore citizenship, permanent residency and employment pass application',
        'services.compliance.title': 'Compliance & Accounting',
        'services.compliance.desc': 'Annual filing, accounting services and company changes/closure',
        'services.wealth.title': 'Family Office Services',
        'services.wealth.desc': 'Comprehensive wealth management solutions tailored to your family',
        'locations.title': 'Service Regions',
        'locations.description': 'We have offices in major cities worldwide to provide localized services',
        'locations.china': 'China',
        'locations.asia': 'Asia Pacific',
        'locations.europe': 'Europe',
        'locations.americas': 'Americas',
        'locations.beijing': 'Beijing',
        'locations.beijingAddress': '123 Business Street, Chaoyang District<br>Enterprise Tower, 15th Floor',
        'locations.shanghai': 'Shanghai',
        'locations.shanghaiAddress': '456 Financial Street, Pudong New Area<br>International Center, 20th Floor',
        'locations.shenzhen': 'Shenzhen',
        'locations.shenzhenAddress': '789 Technology Park Road, Nanshan District<br>Innovation Tower, 12th Floor',
        'locations.singapore': 'Singapore',
        'locations.singaporeAddress': 'Marina Bay Financial Centre<br>Tower 1, Level 18',
        'locations.tokyo': 'Tokyo',
        'locations.tokyoAddress': 'Shibuya-ku, Shibuya 2-21-1<br>Shibuya Hikarie 25F',
        'locations.london': 'London',
        'locations.londonAddress': '1 Canada Square<br>Canary Wharf, E14 5AB',
        'locations.newyork': 'New York',
        'locations.newyorkAddress': '350 Fifth Avenue<br>New York, NY 10118',
        'clients.title': 'Trusted by 1000+ clients and partners',
        'success.companies': 'Integrated Companies',
        'success.offshore': 'Offshore Companies',
        'success.family': 'Family Offices',
        'success.odi': 'ODI Filing',
        'success.factory': 'Overseas Factory Establishment',
        'success.identity': 'Overseas Identity',
        'cta.title': 'Talk to our expert team today',
        'cta.subtitle': 'Lets get things moving!',
        'cta.button': 'Contact Us',
        'fixed.consulting': 'Consulting & Process',
        'fixed.whatsapp': 'WhatsApp',
        'fixed.plan': 'Get Registration Plan',
        'fixed.wechat': 'Copy WeChat ID',
        'footer.tagline': 'Transforming enterprises through strategic innovation and technological excellence',
        'footer.services': 'Services',
        'footer.initiatives': 'Initiatives',
        'footer.insights': 'Insights',
        'footer.about': 'About Us',
        'footer.familyOffice': 'Family Office Services',
        'footer.citizenship': 'Singapore Citizenship Application',
        'footer.taxResidency': 'Singapore Tax Residency Application',
        'footer.privateBanking': 'Private Banking Services for High Net Worth Individuals',
        'footer.companyReg': 'Singapore Company Registration',
        'footer.move2sg': 'Move2SG',
        'footer.kyonder': 'K-Yonder',
        'footer.insight1': "Asia's Economic Resilience Amid Global Uncertainty",
        'footer.insight2': "The Rise of Southeast Asia's Digital Payment and E-Commerce Economy",
        'footer.insight3': 'Why Crypto Companies Are Choosing Singapore Over the U.S',
        'footer.insight4': 'Unlocking Growth with Expert Strategic Advisory in FinTech',
        'footer.insight5': 'Key Benefits of Expert Digital Asset Management in the Web3 Era',
        'footer.insight6': 'The Role of Family Office Services in Wealth Preservation: Insights from Experts',
        'footer.insight7': 'Simplifying the Singapore PR and Citizenship Application Process for Expats',
        'footer.gettingStarted': 'Getting Started',
        'footer.privacy': 'Privacy Policy',
        'footer.talentNetwork': 'Join Our Talent Network',
        'footer.recruitmentPrefix': 'Share your resume with us at ',
        'footer.recruitmentSuffix': ", and we'll be in touch when a suitable opportunity arises.",
        'footer.copyright': 'Copyright © 2014-2024 Lotusia Pte Ltd 新企程. All rights reserved. Lotusia Pte Ltd 新企程 operates in full compliance with all applicable local and international laws. Please note that Lotusia Pte Ltd 新企程 has obtained necessary waivers and is not subject to certain regulatory codes or requirements. All protections and obligations under these codes may not apply. Further information is available upon request.',
    }
};

// 当前语言
let currentLang = localStorage.getItem('language') || 'zh';

// 切换语言函数
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);

    // 更新HTML lang属性
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // 更新所有带有data-i18n属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // 更新表单placeholder
    updateFormPlaceholders(lang);

    // 更新表单选项
    updateFormOptions(lang);
}

// 更新表单placeholder
function updateFormPlaceholders(lang) {
    const placeholders = {
        'name': translations[lang]['form.namePlaceholder'],
        'email': translations[lang]['form.emailPlaceholder'],
        'company': translations[lang]['form.companyPlaceholder'],
        'message': translations[lang]['form.messagePlaceholder'],
    };

    Object.keys(placeholders).forEach(id => {
        const element = document.getElementById(id);
        if (element && placeholders[id]) {
            element.placeholder = placeholders[id];
        }
    });

    // Update phone number input placeholder
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.placeholder = lang === 'zh' ? '123 4567 8900' : '123 456 7890';
    }
}

// 更新表单选项
function updateFormOptions(lang) {
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        serviceSelect.innerHTML = `
            <option value="">${translations[lang]['form.selectService']}</option>
            <option value="consulting">${translations[lang]['form.consulting']}</option>
            <option value="technology">${translations[lang]['form.technology']}</option>
            <option value="data">${translations[lang]['form.data']}</option>
            <option value="change">${translations[lang]['form.change']}</option>
            <option value="other">${translations[lang]['form.other']}</option>
        `;
    }
}

// ===================================
// Navigation Scroll Effect
// ===================================

const nav = document.getElementById('nav');
const topBar = document.querySelector('.top-bar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        nav.classList.add('scrolled');
        if (topBar) topBar.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
        if (topBar) topBar.classList.remove('scrolled');
    }
});

// ===================================
// Mobile Navigation Toggle
// ===================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navActions = document.querySelector('.nav-actions');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navActions.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// ===================================
// Smooth Scroll for Anchor Links
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu) navMenu.classList.remove('active');
            if (navActions) navActions.classList.remove('active');
            if (navToggle) navToggle.classList.remove('active');
        }
    });
});

// ===================================
// Form Handling
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Validate required fields
        const requiredFields = ['name', 'email', 'company', 'service', 'message'];
        let isValid = true;

        requiredFields.forEach(field => {
            const input = contactForm.querySelector(`[name="${field}"]`);
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#E53E3E';
            } else {
                input.style.borderColor = '';
            }
        });

        if (!isValid) {
            alert('请填写所有必填字段');
            return;
        }

        // Here you would typically send the data to your backend
        console.log('Form submitted:', data);

        // Show success message
        alert('感谢您的咨询！我们的团队将尽快与您联系。');

        // Reset form
        contactForm.reset();
    });

    // Remove error styling on input
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
}

// ===================================
// Intersection Observer for Animations
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card-simple').forEach(card => {
    observer.observe(card);
});

// Observe location cards
document.querySelectorAll('.location-card').forEach(card => {
    observer.observe(card);
});

// Observe client stats
document.querySelectorAll('.client-stat').forEach(stat => {
    observer.observe(stat);
});

// ===================================
// Stats Counter Animation
// ===================================

const animateCounter = (element, target, suffix = '') => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.client-stat-number');
            if (statNumber && !statNumber.classList.contains('animated')) {
                statNumber.classList.add('animated');
                const text = statNumber.textContent;

                // Extract number and suffix
                const match = text.match(/(\d+)([+%]?)/);
                if (match) {
                    const number = parseInt(match[1]);
                    const suffix = match[2];
                    statNumber.textContent = '0' + suffix;
                    animateCounter(statNumber, number, suffix);
                }
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.client-stat').forEach(stat => {
    statsObserver.observe(stat);
});

// ===================================
// Language Selector
// ===================================

const topBarLang = document.getElementById('topBarLang');

if (topBarLang) {
    // 设置初始语言
    topBarLang.value = currentLang;

    topBarLang.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        switchLanguage(selectedLang);
    });
}

// ===================================
// Copy to Clipboard for Contact Info
// ===================================

const contactValues = document.querySelectorAll('.contact-value');

contactValues.forEach(value => {
    if (value.tagName === 'A') return; // Skip links

    value.style.cursor = 'pointer';
    value.title = '点击复制';

    value.addEventListener('click', () => {
        const text = value.textContent;
        navigator.clipboard.writeText(text).then(() => {
            // Show temporary feedback
            const originalText = value.textContent;
            value.textContent = '已复制!';
            value.style.color = 'var(--primary)';

            setTimeout(() => {
                value.textContent = originalText;
                value.style.color = '';
            }, 1500);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    });
});

// ===================================
// Form Field Validation
// ===================================

const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value && !emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#E53E3E';
        } else {
            emailInput.style.borderColor = '';
        }
    });
}

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Allow only numbers, spaces, +, -, and ()
        e.target.value = e.target.value.replace(/[^\d\s+\-()]/g, '');
    });
}

// ===================================
// Scroll to Top Button (Optional)
// ===================================

const createScrollToTop = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
        button.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    });
};

// Uncomment to enable scroll to top button
// createScrollToTop();

// ===================================
// Phone Country Code Selector
// ===================================

const countries = [
    { name: 'Afghanistan', code: '+93', flag: '🇦🇫' },
    { name: 'Albania', code: '+355', flag: '🇦🇱' },
    { name: 'Algeria', code: '+213', flag: '🇩🇿' },
    { name: 'Andorra', code: '+376', flag: '🇦🇩' },
    { name: 'Angola', code: '+244', flag: '🇦🇴' },
    { name: 'Argentina', code: '+54', flag: '🇦🇷' },
    { name: 'Australia', code: '+61', flag: '🇦🇺' },
    { name: 'Austria', code: '+43', flag: '🇦🇹' },
    { name: 'Bangladesh', code: '+880', flag: '🇧🇩' },
    { name: 'Belgium', code: '+32', flag: '🇧🇪' },
    { name: 'Brazil', code: '+55', flag: '🇧🇷' },
    { name: 'Canada', code: '+1', flag: '🇨🇦' },
    { name: 'China', code: '+86', flag: '🇨🇳' },
    { name: 'Denmark', code: '+45', flag: '🇩🇰' },
    { name: 'Egypt', code: '+20', flag: '🇪🇬' },
    { name: 'Finland', code: '+358', flag: '🇫🇮' },
    { name: 'France', code: '+33', flag: '🇫🇷' },
    { name: 'Germany', code: '+49', flag: '🇩🇪' },
    { name: 'Greece', code: '+30', flag: '🇬🇷' },
    { name: 'Hong Kong', code: '+852', flag: '🇭🇰' },
    { name: 'India', code: '+91', flag: '🇮🇳' },
    { name: 'Indonesia', code: '+62', flag: '🇮🇩' },
    { name: 'Ireland', code: '+353', flag: '🇮🇪' },
    { name: 'Israel', code: '+972', flag: '🇮🇱' },
    { name: 'Italy', code: '+39', flag: '🇮🇹' },
    { name: 'Japan', code: '+81', flag: '🇯🇵' },
    { name: 'Malaysia', code: '+60', flag: '🇲🇾' },
    { name: 'Mexico', code: '+52', flag: '🇲🇽' },
    { name: 'Netherlands', code: '+31', flag: '🇳🇱' },
    { name: 'New Zealand', code: '+64', flag: '🇳🇿' },
    { name: 'Norway', code: '+47', flag: '🇳🇴' },
    { name: 'Pakistan', code: '+92', flag: '🇵🇰' },
    { name: 'Philippines', code: '+63', flag: '🇵🇭' },
    { name: 'Poland', code: '+48', flag: '🇵🇱' },
    { name: 'Portugal', code: '+351', flag: '🇵🇹' },
    { name: 'Russia', code: '+7', flag: '🇷🇺' },
    { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
    { name: 'Singapore', code: '+65', flag: '🇸🇬' },
    { name: 'South Africa', code: '+27', flag: '🇿🇦' },
    { name: 'South Korea', code: '+82', flag: '🇰🇷' },
    { name: 'Spain', code: '+34', flag: '🇪🇸' },
    { name: 'Sweden', code: '+46', flag: '🇸🇪' },
    { name: 'Switzerland', code: '+41', flag: '🇨🇭' },
    { name: 'Taiwan', code: '+886', flag: '🇹🇼' },
    { name: 'Thailand', code: '+66', flag: '🇹🇭' },
    { name: 'Turkey', code: '+90', flag: '🇹🇷' },
    { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
    { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
    { name: 'United States', code: '+1', flag: '🇺🇸' },
    { name: 'Vietnam', code: '+84', flag: '🇻🇳' }
];

let selectedCountry = countries.find(c => c.code === '+1') || countries[0];

// Initialize phone code selector
function initPhoneCodeSelector() {
    const phoneCodeButton = document.getElementById('phoneCodeButton');
    const phoneCodeMenu = document.getElementById('phoneCodeMenu');
    const phoneCodeList = document.getElementById('phoneCodeList');
    const countrySearch = document.getElementById('countrySearch');

    if (!phoneCodeButton || !phoneCodeMenu || !phoneCodeList) return;

    // Populate country list
    countries.forEach(country => {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'phone-code-option';
        option.innerHTML = `
            <span class="option-flag">${country.flag}</span>
            <span class="option-name">${country.name}</span>
            <span class="option-code">${country.code}</span>
        `;
        option.dataset.name = country.name.toLowerCase();
        option.dataset.code = country.code;
        option.dataset.flag = country.flag;

        option.addEventListener('click', () => {
            selectCountry(country);
            phoneCodeMenu.classList.remove('active');
            countrySearch.value = '';
            filterCountries('');
        });

        phoneCodeList.appendChild(option);
    });

    // Toggle dropdown
    phoneCodeButton.addEventListener('click', (e) => {
        e.stopPropagation();
        phoneCodeMenu.classList.toggle('active');
        if (phoneCodeMenu.classList.contains('active')) {
            countrySearch.focus();
        }
    });

    // Search functionality
    countrySearch.addEventListener('input', (e) => {
        filterCountries(e.target.value);
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!phoneCodeButton.contains(e.target) && !phoneCodeMenu.contains(e.target)) {
            phoneCodeMenu.classList.remove('active');
            countrySearch.value = '';
            filterCountries('');
        }
    });

    // Prevent dropdown from closing when clicking inside menu
    phoneCodeMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function selectCountry(country) {
    selectedCountry = country;
    const phoneCodeButton = document.getElementById('phoneCodeButton');
    if (phoneCodeButton) {
        phoneCodeButton.querySelector('.selected-flag').textContent = country.flag;
        phoneCodeButton.querySelector('.selected-code').textContent = country.code;
    }
}

function filterCountries(searchTerm) {
    const options = document.querySelectorAll('.phone-code-option');
    const term = searchTerm.toLowerCase();

    options.forEach(option => {
        const name = option.dataset.name;
        const code = option.dataset.code.toLowerCase();
        if (name.includes(term) || code.includes(term)) {
            option.classList.remove('hidden');
        } else {
            option.classList.add('hidden');
        }
    });
}

// ===================================
// Loading State
// ===================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // 初始化语言
    switchLanguage(currentLang);

    // Initialize phone code selector
    initPhoneCodeSelector();
});

// ===================================
// Utility: Debounce Function
// ===================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// Resize Handler
// ===================================

const handleResize = debounce(() => {
    // Recalculate any size-dependent features
    console.log('Window resized to:', window.innerWidth);
}, 250);

window.addEventListener('resize', handleResize);

// ===================================
// Fixed Action Buttons - Copy WeChat
// ===================================

const copyWechatBtn = document.getElementById('copyWechatBtn');

if (copyWechatBtn) {
    copyWechatBtn.addEventListener('click', () => {
        const wechatId = '18118749913';

        // Copy to clipboard
        navigator.clipboard.writeText(wechatId).then(() => {
            // Get the button text element
            const btnText = copyWechatBtn.querySelector('span');
            const originalText = btnText.textContent;

            // Show success message
            btnText.textContent = currentLang === 'zh' ? '复制成功！' : 'Copied!';
            copyWechatBtn.style.background = 'var(--primary)';
            copyWechatBtn.style.color = 'var(--white)';

            // Reset after 2 seconds
            setTimeout(() => {
                btnText.textContent = originalText;
                copyWechatBtn.style.background = '';
                copyWechatBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
            alert(currentLang === 'zh' ? '复制失败，请手动复制：18118749913' : 'Copy failed, please copy manually: 18118749913');
        });
    });
}