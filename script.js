function createAccount() {
    alert("✅ Аккаунт успешно создан! ");
    console.log("Пользователь нажал 'Create an Account'");
}

function choosePlan() {
    alert("📋 Переход на страницу выбора тарифов ");
    console.log("Пользователь нажал 'Choose your plan'");
}

window.addEventListener('scroll', () => {
    const buttons = document.querySelectorAll('.btn-red');
    buttons.forEach(btn => {
        if (window.scrollY > 200) {
            btn.style.transform = 'scale(1.05)';
        } else {
            btn.style.transform = 'scale(1)';
        }
    });
});

window.onload = () => {
    console.log("%cСайт G7 Technologies загружен успешно!", "color: #e63939; font-weight: bold;");
};

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('billing-toggle');
    const monthlyLabels = document.querySelectorAll('.toggle-label.monthly');
    const yearlyLabels = document.querySelectorAll('.toggle-label.yearly');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const plansContainer = document.getElementById('plans-container');

    function renderPlans(isYearly) {
        const multiplier = isYearly ? 0.8 : 1; 

        plansContainer.innerHTML = `
            <div class="plan-card">
                <h3>Basic</h3>
                <div class="price">
                    <span class="currency">$</span>
                    <span class="amount">${(9.99 * multiplier).toFixed(2)}</span>
                    <span class="period">/${isYearly ? 'year' : 'month'}</span>
                </div>
                <ul>
                    <li>✓ 10 GB SSD Storage</li>
                    <li>✓ 1 Website</li>
                    <li>✓ Free SSL</li>
                    <li>✓ 24/7 Support</li>
                </ul>
                <button class="btn btn-red">Choose Basic</button>
            </div>

            <div class="plan-card popular">
                <div class="popular-badge">Most Popular</div>
                <h3>Premium</h3>
                <div class="price">
                    <span class="currency">$</span>
                    <span class="amount">${(19.99 * multiplier).toFixed(2)}</span>
                    <span class="period">/${isYearly ? 'year' : 'month'}</span>
                </div>
                <ul>
                    <li>✓ Unlimited SSD Storage</li>
                    <li>✓ Unlimited Websites</li>
                    <li>✓ Free SSL + CDN</li>
                    <li>✓ Priority 24/7 Support</li>
                    <li>✓ Daily Backups</li>
                </ul>
                <button class="btn btn-red">Choose Premium</button>
            </div>
        `;
    }

    toggle.addEventListener('change', () => {
        const isYearly = toggle.checked;
        
        monthlyLabels.forEach(el => el.classList.toggle('active', !isYearly));
        yearlyLabels.forEach(el => el.classList.toggle('active', isYearly));

        renderPlans(isYearly);
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    renderPlans(false);
});

