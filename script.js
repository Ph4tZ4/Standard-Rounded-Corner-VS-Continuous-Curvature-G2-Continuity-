const btnSeparate = document.getElementById('btnSeparate');
const btnOverlay = document.getElementById('btnOverlay');

btnSeparate.addEventListener('click', () => {
    document.body.classList.remove('overlay-mode');
    btnSeparate.classList.add('active');
    btnOverlay.classList.remove('active');
});

btnOverlay.addEventListener('click', () => {
    document.body.classList.add('overlay-mode');
    btnOverlay.classList.add('active');
    btnSeparate.classList.remove('active');
});

// Copy Source Code Logic
const copyBtn = document.getElementById('copyBtn');
copyBtn.addEventListener('click', async () => {
    try {
        const snippet = `<!-- Squircle Card Component -->
<style>
.squircle-card-wrapper {
    position: relative;
    width: 260px;
    height: 260px;
    font-family: system-ui, -apple-system, sans-serif;
}

.squircle-card {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #888888;
    background: linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    box-shadow: 0 30px 60px rgba(0,0,0,0.5);
    /* G2 Continuous Squircle Path */
    clip-path: path("M 130,0 L 176.8,0 C 230.9,0 260,29.1 260,83.2 L 260,176.8 C 260,230.9 230.9,260 176.8,260 L 83.2,260 C 29.1,260 0,230.9 0,176.8 L 0,83.2 C 0,29.1 29.1,0 83.2,0 Z");
}

.squircle-card span {
    font-size: 1.3rem;
    font-weight: 500;
    margin-bottom: 4px;
}

.squircle-card small {
    font-size: 0.85rem;
    color: #86868b;
    font-weight: 300;
}

.squircle-border {
    position: absolute;
    inset: 0;
    pointer-events: none;
}
</style>

<div class="squircle-card-wrapper">
    <div class="squircle-card">
        <span>Squircle</span>
        <small>G2 Continuous</small>
    </div>
    <!-- 1px Glass Border matching the path -->
    <svg class="squircle-border" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
        <path fill="none" stroke="rgba(128,128,128,0.5)" stroke-width="1" d="M 130,0 L 176.8,0 C 230.9,0 260,29.1 260,83.2 L 260,176.8 C 260,230.9 230.9,260 176.8,260 L 83.2,260 C 29.1,260 0,230.9 0,176.8 L 0,83.2 C 0,29.1 29.1,0 83.2,0 Z" />
    </svg>
</div>`;
        await navigator.clipboard.writeText(snippet);
        
        const span = copyBtn.querySelector('span');
        const originalText = span.textContent;
        
        copyBtn.classList.add('copied');
        span.textContent = 'Copied!';
        
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            span.textContent = originalText;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('ไม่สามารถคัดลอกโค้ดได้ครับ');
    }
});
