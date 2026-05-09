// 頁面加載動畫
document.addEventListener('DOMContentLoaded', () => {
    const activeSection = document.querySelector('section.active');
    if (activeSection) {
        setTimeout(() => {
            activeSection.style.opacity = '1';
            activeSection.style.transform = 'translateY(0)';
        }, 100);
    }
});
// 返回頂部按鈕功能
function createBackToTop() {
    const btn = document.createElement('div');
    btn.className = 'back-to-top';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 200 ? 'flex' : 'none';
    });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
} 

// 導航欄交互
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// 倒計時計算函數
function updateCountdown() {
    const targetDate = new Date('2025-04-01T00:00:00');
    const currentDate = new Date();
    
    const timeDifference = targetDate - currentDate;
    const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
    
    document.getElementById('days-left').textContent = daysLeft > 0 ? daysLeft : 0;
}

// 初始化倒計時
document.addEventListener('DOMContentLoaded', () => {
    // 頁面加載時立即更新
    updateCountdown();
    
    // 每天午夜更新一次
    const now = new Date();
    const night = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0
    );
    
    const timeout = night.getTime() - now.getTime();
    
    setTimeout(() => {
        updateCountdown();
        // 之後每天更新一次
        setInterval(updateCountdown, 86400000);
    }, timeout);
});

// 動態歡迎語
const pageTitle = document.title.split('|')[0].trim();
    alert(`你好，歡迎來到${pageTitle}部分`);

    // 討論區功能
    const discussionInput = document.getElementById('discussion-input');
    const sendButton = document.getElementById('send-button');
    const discussionComments = document.getElementById('discussion-comments');

    // 發送評論
    sendButton.addEventListener('click', () => {
        const comment = discussionInput.value.trim();
        if (comment) {
            const commentItem = document.createElement('li');
            commentItem.innerText = comment;
            discussionComments.appendChild(commentItem);
            discussionInput.value = '';
            discussionComments.scrollTop = discussionComments.scrollHeight;
        }
    });

    // 按鈕點擊特效
    sendButton.addEventListener('mouseover', () => {
        sendButton.style.transform = 'scale(1.1)';
    });

    sendButton.addEventListener('mouseout', () => {
        sendButton.style.transform = 'scale(1)';
    });
