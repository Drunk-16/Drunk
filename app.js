// ===== app.js：页面交互逻辑 =====

document.addEventListener('DOMContentLoaded', () => {
  // 1. 页脚显示当前年份
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. 移动端菜单切换
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // 点击菜单项后自动收起菜单（移动端）
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. 「打个招呼」按钮 + Toast 提示
  const greetBtn = document.getElementById('greetBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  if (greetBtn) {
    greetBtn.addEventListener('click', () => {
      const hour = new Date().getHours();
      let greeting = '你好！';
      if (hour < 12) greeting = '早上好！欢迎浏览我的网页 👋';
      else if (hour < 18) greeting = '下午好！欢迎浏览我的网页 👋';
      else greeting = '晚上好！欢迎浏览我的网页 👋';
      showToast(greeting);
    });
  }

  // 4. 联系表单提交（前端演示，不实际发送）
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      showToast(`${name}，你的留言已提交，感谢反馈！`);
      contactForm.reset();
    });
  }

  // 5. 导航链接高亮：滚动到对应区块时高亮当前菜单项
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < bottom) {
          link.style.color = 'var(--color-primary)';
        } else {
          link.style.color = '';
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav);
  highlightNav();
});
