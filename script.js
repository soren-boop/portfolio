// ============================================
// 平滑滚动导航
// ============================================

// 当点击导航链接时，页面平滑滚动到对应部分
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // 获取点击的链接指向的元素
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            // 平滑滚动到目标元素
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// 联系表单处理
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // 显示成功消息
        alert(`感谢 ${name}！\n\n你的消息已收到：\n邮箱：${email}\n消息：${message}\n\n我会尽快回复你！`);
        
        // 清空表单
        this.reset();
    });
}

// ============================================
// 页面加载时的动画效果
// ============================================

// 当页面加载完成时，添加淡入动画
window.addEventListener('load', function() {
    // 给所有卡片添加淡入效果
    const cards = document.querySelectorAll('.skill-card, .project-card');
    
    cards.forEach((card, index) => {
        // 初始状态：隐藏和透明
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        // 延迟执行动画
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100); // 每个卡片延迟100毫秒
    });
});

// ============================================
// 滚动时的导航栏变色
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollPosition = 0;

window.addEventListener('scroll', function() {
    const currentScrollPosition = window.pageYOffset;
    
    // 当向下滚动时，导航栏添加阴影效果
    if (currentScrollPosition > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollPosition = currentScrollPosition;
});

// ============================================
// 进度条动画
// ============================================

// 当用户滚动到技能部分时，进度条开始填充
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

let progressAnimated = false;

window.addEventListener('scroll', function() {
    const skillsSection = document.querySelector('.skills');
    
    // 如果技能部分在视口内，且还未动画过
    if (skillsSection && isInViewport(skillsSection) && !progressAnimated) {
        // 触发进度条动画
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 10);
        });
        
        progressAnimated = true;
    }
});

// ============================================
// 控制台欢迎信息
// ============================================

console.log('%c👋 欢迎来到我的作品集网站！', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%c这个网站是用 HTML、CSS、JavaScript 从零开始创建的。', 'font-size: 14px; color: #6b7280;');
console.log('%c如果你想了解代码，请打开开发者工具查看源代码。', 'font-size: 14px; color: #6b7280;');