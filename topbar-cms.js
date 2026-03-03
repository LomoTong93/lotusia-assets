/**
 * Webflow CMS Top Bar Integration
 * 从 CMS Collection 读取数据并填充到顶部栏
 */

(function() {
  'use strict';

  // 从 CMS 数据填充顶部栏
  function populateTopBarFromCMS() {
    // 查找隐藏的 CMS 数据容器
    const cmsData = document.querySelector('.site-settings-data');

    if (!cmsData) {
      console.warn('Top Bar CMS: .site-settings-data container not found');
      return;
    }

    // 读取 CMS 数据
    const phoneNumber = cmsData.querySelector('.cms-phone-number')?.textContent.trim();
    const phoneLink = cmsData.querySelector('.cms-phone-link')?.textContent.trim();
    const emailAddress = cmsData.querySelector('.cms-email-address')?.textContent.trim();
    const emailLink = cmsData.querySelector('.cms-email-link')?.textContent.trim();
    const facebookUrl = cmsData.querySelector('.cms-facebook-url')?.textContent.trim();
    const twitterUrl = cmsData.querySelector('.cms-twitter-url')?.textContent.trim();
    const instagramUrl = cmsData.querySelector('.cms-instagram-url')?.textContent.trim();
    const linkedinUrl = cmsData.querySelector('.cms-linkedin-url')?.textContent.trim();

    // 更新电话
    if (phoneNumber && phoneLink) {
      const phoneEl = document.getElementById('topbar-phone');
      const phoneTextEl = document.getElementById('topbar-phone-text');
      if (phoneEl) phoneEl.href = phoneLink;
      if (phoneTextEl) phoneTextEl.textContent = phoneNumber;
    }

    // 更新邮箱
    if (emailAddress && emailLink) {
      const emailEl = document.getElementById('topbar-email');
      const emailTextEl = document.getElementById('topbar-email-text');
      if (emailEl) emailEl.href = emailLink;
      if (emailTextEl) emailTextEl.textContent = emailAddress;
    }

    // 更新社交媒体链接
    if (facebookUrl) {
      const fbEl = document.getElementById('topbar-facebook');
      if (fbEl) fbEl.href = facebookUrl;
    }

    if (twitterUrl) {
      const twEl = document.getElementById('topbar-twitter');
      if (twEl) twEl.href = twitterUrl;
    }

    if (instagramUrl) {
      const igEl = document.getElementById('topbar-instagram');
      if (igEl) igEl.href = instagramUrl;
    }

    if (linkedinUrl) {
      const liEl = document.getElementById('topbar-linkedin');
      if (liEl) liEl.href = linkedinUrl;
    }

    console.log('Top Bar CMS: Data populated successfully');
  }

  // 当 DOM 加载完成后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', populateTopBarFromCMS);
  } else {
    // DOM 已经加载完成
    populateTopBarFromCMS();
  }

})();
