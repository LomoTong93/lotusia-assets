/**
 * Footer 多语言支持 - 完整版
 * 包含 Services 和 Insights 的翻译映射表
 * 无需修改 CMS Collection 结构
 */

(function() {
  'use strict';

  // Services 翻译映射表
  const servicesTranslations = {
    'Family Office Services': '家族办公室服务',
    'Singapore Company Changes/Closures': '新加坡公司变更/注销',
    'Singapore Company Accounting Services': '新加坡公司会计服务',
    'Overseas Company Annual Filing': '海外公司年度申报',
    '​​Singapore Company Annual Filing': '新加坡公司年度申报',
    'Work Pass & Immigration Services for Selected Jurisdictions': '特定司法管辖区工作准证及移民服务',
    'Employment Pass Application': '就业准证申请',
    'Permanent Residency Application': '永久居民申请',
    'Singapore Citizenship Application': '新加坡公民申请',
    'Document Translation': '文件翻译',
    'Notarization Services': '公证服务',
    'Document Legalization': '文件认证',
    'Singapore Tax Residency Application': '新加坡税务居民申请',
    'Singapore GST Application': '新加坡消费税申请',
    'Singapore Trademark Application': '新加坡商标申请',
    'Private Banking Services for High Net Worth Individuals': '高净值人士私人银行服务',
    'Offshore Bank Account Opening': '离岸银行开户',
    'Singapore Corporate Bank Account Opening': '新加坡企业银行开户',
    'Transfer of Ready-Made Shelf Companies in Singapore': '新加坡现成公司转让',
    'BVI Company Registration': 'BVI 公司注册',
    'Cayman Islands Company Registration': '开曼群岛公司注册',
    'Hong Kong Company Registration': '香港公司注册',
    'Singapore Company Registration': '新加坡公司注册'
  };

  // Insights 翻译映射表
  const insightsTranslations = {
    'Singapore Introduces AI-Focused ONE Pass with S$30,000 Income Requirement': '新加坡推出聚焦人工智能的 ONE Pass，收入要求为 3 万新元',
    'Hong Kong Budget 2026/27: Key Policy Developments for Global Expansion, Capital Markets, Family Offices and Digital Assets': '香港 2026/27 年度预算案：全球扩张、资本市场、家族办公室和数字资产的关键政策发展',
    'Singapore Budget 2026: 8 Key Policy Changes Affecting EP, Tax, AI Support and Overseas Expansion': '新加坡 2026 年预算案：影响就业准证、税收、人工智能支持和海外扩张的 8 项关键政策变化',
    'Understanding Hong Kong\'s Entrepreneur Investment Visa: From Approval to Permanent Residency': '了解香港创业投资签证：从批准到永久居留',
    'Why Semiconductor Companies are Expanding in Singapore': '为什么半导体公司在新加坡扩张',
    'Understanding the "Singapore +1" Strategy Through the China-Singapore (Chongqing) Business Overseas Expansion Cooperation Seminar': '通过中新（重庆）企业海外扩张合作研讨会了解"新加坡+1"战略',
    'Lotusia Group Supports Inclusive Christmas Initiative with MINDS at Fernvale Community Club': 'Lotusia 集团在芬维尔社区俱乐部与 MINDS 合作支持包容性圣诞节活动',
    'Jacob Tao: Leadership at the Intersection of Cross-Border Execution and Community Impact': 'Jacob Tao：跨境执行与社区影响交汇处的领导力',
    '2025 Globalization Insights: CSR, Automative Expansion and Family Office Integration': '2025 年全球化洞察：企业社会责任、汽车扩张和家族办公室整合',
    'Bizzkey, Powered by Lotusia Group to Debut at Singapore FinTech Festival 2025': 'Bizzkey（由 Lotusia 集团提供支持）将在 2025 年新加坡金融科技节首次亮相',
    'From Token to Treasury: Why Digital Banking Belongs in Your Web3 Incorporation Stack': '从代币到资金管理：为什么数字银行属于您的 Web3 注册堆栈',
    'Lions Club of Singapore Lotusia partnered with MINDS to bring inclusive cinema experience to 15 children with intellectual disabilities': '新加坡 Lotusia 狮子会与 MINDS 合作，为 15 名智力障碍儿童带来包容性电影体验',
    'Malaysia Company Registration for Foreigners: Everything You Need to Know in 2025': '外国人在马来西亚注册公司：2025 年您需要了解的一切',
    'Lions Club of Singapore Lotusia Appoints New President and Unveils 2025-2026 Charity Vision': '新加坡 Lotusia 狮子会任命新主席并公布 2025-2026 年慈善愿景',
    'Lotusia Group Awarded Singapore\'s Fast-Moving Company at the 2025 SME 100 Awards': 'Lotusia 集团在 2025 年中小企业 100 强奖中荣获新加坡快速发展公司奖',
    'CSP Regulations 2025 Officially Implemented: Singapore\'s Corporate Service Industry Faces Major Overhaul': 'CSP 法规 2025 正式实施：新加坡企业服务行业面临重大改革',
    'Asia\'s Economic Resilience Amid Global Uncertainty': '全球不确定性中的亚洲经济韧性',
    'The Rise of Southeast Asia\'s Digital Payment and ECommerce Economy': '东南亚数字支付和电子商务经济的崛起',
    'Why Crypto Companies Are Choosing Singapore Over the U.S': '为什么加密公司选择新加坡而非美国',
    'Unlocking Growth with Expert Strategic Advisory in FinTech': '通过金融科技专家战略咨询释放增长',
    'Key Benefits of Expert Digital Asset Management in the Web3 Era': 'Web3 时代专家数字资产管理的关键优势',
    'The Role of Family Office Services in Wealth Preservation: Insights from Experts': '家族办公室服务在财富保值中的作用：专家见解',
    'Simplifying the Singapore PR and Citizenship Application Process for Expats': '为外籍人士简化新加坡永久居民和公民申请流程',
    'Maximizing Offshore Opportunities: The Benefits of BVI and Cayman Islands Incorporation Services': '最大化离岸机会：BVI 和开曼群岛注册服务的好处',
    'Navigating Singapore\'s Financial Landscape: Expert Accounting and Tax Planning Services': '驾驭新加坡金融格局：专家会计和税务规划服务',
    'Streamlining Corporate Compliance: Ensuring Your Business Stays Ahead of Regulations': '简化企业合规：确保您的业务领先于法规'
  };

  // 静态内容翻译字典
  const staticTranslations = {
    zh: {
      'footer.services': '服务',
      'footer.initiatives': '项目',
      'footer.insights': '洞察',
      'footer.about': '关于我们',
      'footer.gettingStarted': '开始使用',
      'footer.privacy': '隐私政策',
      'footer.talentNetwork': '加入我们的人才网络',
      'footer.recruitmentText': '请将您的简历发送至 recruitment@lotusia.com.sg，我们会在有合适机会时与您联系。',
      'footer.copyright': '版权所有 © 2014-2024 Lotusia Pte Ltd 新企程。保留所有权利。Lotusia Pte Ltd 新企程在完全遵守所有适用的当地和国际法律的情况下运营。请注意，Lotusia Pte Ltd 新企程已获得新加坡金融管理局（MAS）颁发的某些监管代码或要求的豁免。所有保护和义务均受这些代码的约束，可能并不适用。如有需要，可提供更多信息。'
    },
    en: {
      'footer.services': 'Services',
      'footer.initiatives': 'Initiatives',
      'footer.insights': 'Insights',
      'footer.about': 'About Us',
      'footer.gettingStarted': 'Getting Started',
      'footer.privacy': 'Privacy Policy',
      'footer.talentNetwork': 'Join Our Talent Network',
      'footer.recruitmentText': 'Share your resume with us at recruitment@lotusia.com.sg, and we\'ll be in touch when a suitable opportunity arises.',
      'footer.copyright': 'Copyright © 2014-2024 Lotusia Pte Ltd. All rights reserved. Lotusia Pte Ltd operates in full compliance with all applicable local and international laws. Please note that Lotusia Pte Ltd has obtained waivers from the Monetary Authority of Singapore (MAS) in respect to certain regulatory codes or requirements. All protections and obligations under these codes may not apply. Further information is available upon request.'
    }
  };

  // 获取当前语言
  function getCurrentLanguage() {
    const stored = localStorage.getItem('language');
    if (stored && (stored === 'zh' || stored === 'en')) {
      return stored;
    }
    const browserLang = navigator.language || navigator.userLanguage;
    return browserLang.startsWith('zh') ? 'zh' : 'en';
  }

  // 翻译静态内容
  function translateStaticContent(lang) {
    const dict = staticTranslations[lang] || staticTranslations.en;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (dict[key]) {
        element.textContent = dict[key];
      }
    });
  }

  // 翻译 Services Collection List
  function translateServices(lang) {
    // 查找 Services 栏目下的所有链接
    const servicesColumn = document.querySelector('.footer-column:nth-child(1)');
    if (!servicesColumn) return;

    const links = servicesColumn.querySelectorAll('a');
    links.forEach(link => {
      const originalText = link.textContent.trim();

      if (lang === 'zh' && servicesTranslations[originalText]) {
        // 保存原始英文文本
        if (!link.hasAttribute('data-original-text')) {
          link.setAttribute('data-original-text', originalText);
        }
        link.textContent = servicesTranslations[originalText];
      } else if (lang === 'en') {
        // 恢复英文文本
        const originalText = link.getAttribute('data-original-text');
        if (originalText) {
          link.textContent = originalText;
        }
      }
    });
  }

  // 翻译 Insights Collection List
  function translateInsights(lang) {
    // 查找 Insights 栏目下的所有链接
    const insightsColumn = document.querySelector('.footer-column:nth-child(3)');
    if (!insightsColumn) return;

    const links = insightsColumn.querySelectorAll('a');
    links.forEach(link => {
      const originalText = link.textContent.trim();

      if (lang === 'zh' && insightsTranslations[originalText]) {
        // 保存原始英文文本
        if (!link.hasAttribute('data-original-text')) {
          link.setAttribute('data-original-text', originalText);
        }
        link.textContent = insightsTranslations[originalText];
      } else if (lang === 'en') {
        // 恢复英文文本
        const originalText = link.getAttribute('data-original-text');
        if (originalText) {
          link.textContent = originalText;
        }
      }
    });
  }

  // 翻译整个页面
  function translatePage(lang) {
    translateStaticContent(lang);
    translateServices(lang);
    translateInsights(lang);

    // 更新 HTML lang 属性
    document.documentElement.lang = lang;

    // 保存到 localStorage
    localStorage.setItem('language', lang);

    // 触发自定义事件
    window.dispatchEvent(new CustomEvent('languageChange', {
      detail: { language: lang }
    }));

    console.log(`Footer translated to ${lang}`);
  }

  // 监听语言切换事件
  window.addEventListener('languageChange', function(event) {
    const newLang = event.detail?.language;
    if (newLang && (newLang === 'zh' || newLang === 'en')) {
      translatePage(newLang);
    }
  });

  // 页面加载时初始化
  function init() {
    const currentLang = getCurrentLanguage();
    translatePage(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 暴露全局 API
  window.footerI18n = {
    setLanguage: translatePage,
    getCurrentLanguage: getCurrentLanguage,
    servicesTranslations: servicesTranslations,
    insightsTranslations: insightsTranslations
  };
})();
