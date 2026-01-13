// 企业页面逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const companyId = urlParams.get('id') || localStorage.getItem('selectedCompany');

    if (companyId && window.companyData[companyId]) {
        loadCompanyData(companyId);
    } else {
        // 默认显示英伟达
        loadCompanyData('nvidia');
    }
});

function loadCompanyData(companyId) {
    const company = window.companyData[companyId];

    if (!company) {
        console.error('未找到企业数据:', companyId);
        return;
    }

    // 更新页面标题和基本信息
    document.getElementById('company-name').textContent = company.name;
    document.getElementById('company-title').textContent = company.name;
    document.getElementById('company-description').textContent = company.description;
    document.getElementById('company-logo').textContent = company.logo;
    document.getElementById('founded-year').textContent = company.founded;
    document.getElementById('headquarters').textContent = company.headquarters;
    document.getElementById('ceo').textContent = company.ceo;
    document.getElementById('employees').textContent = company.employees;

    // 加载业务概况
    loadBusinessOverview(company.business);

    // 加载财务数据
    loadFinancialData(company.financials);

    // 加载战略方向
    document.getElementById('company-strategy').textContent = company.strategy;

    // 加载最新动态
    loadCompanyNews(company.recentNews);

    // 加载创始人观点
    loadFounderQuotes(company.founderQuotes);

    // 加载财务图表
    loadFinancialChart(companyId);

    // 更新页面标题
    document.title = `${company.name} - AI产业链分析平台`;
}

function loadBusinessOverview(business) {
    const container = document.getElementById('business-container');
    container.innerHTML = '';

    business.forEach(item => {
        const businessCard = document.createElement('div');
        businessCard.className = 'business-card';
        businessCard.innerHTML = `
            <div class="business-icon">💼</div>
            <h3>${item}</h3>
        `;
        container.appendChild(businessCard);
    });
}

function loadFinancialData(financials) {
    const container = document.getElementById('financial-container');
    container.innerHTML = '';

    const financialItems = [
        { key: 'revenue', label: '营收', value: financials.revenue },
        { key: 'profit', label: '利润', value: financials.profit || 'N/A' },
        { key: 'debt', label: '负债', value: financials.debt || 'N/A' },
        { key: 'cash', label: '现金储备', value: financials.cash || 'N/A' }
    ];

    financialItems.forEach(item => {
        const financialCard = document.createElement('div');
        financialCard.className = 'financial-card';
        financialCard.innerHTML = `
            <h3>${item.value}</h3>
            <p>${item.label}</p>
        `;
        container.appendChild(financialCard);
    });
}

function loadFinancialChart(companyId) {
    const ctx = document.getElementById('financialChart').getContext('2d');

    // 模拟财务数据
    const financialData = {
        'nvidia': {
            labels: ['2020', '2021', '2022', '2023', '2024'],
            revenue: [109, 166, 269, 221, 269],
            profit: [28, 43, 97, 43, 122]
        },
        'openai': {
            labels: ['2020', '2021', '2022', '2023', '2024'],
            revenue: [0.1, 0.3, 2, 8, 20],
            profit: [-5, -5, -7, -5, -5]
        },
        'tesla': {
            labels: ['2020', '2021', '2022', '2023', '2024'],
            revenue: [315, 538, 814, 967, 967],
            profit: [7, 56, 126, 150, 149]
        }
    };

    const data = financialData[companyId] || financialData['nvidia'];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: '营收 (亿美元)',
                data: data.revenue,
                backgroundColor: '#667eea',
                borderColor: '#667eea',
                borderWidth: 1
            }, {
                label: '利润 (亿美元)',
                data: data.profit,
                backgroundColor: '#764ba2',
                borderColor: '#764ba2',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: '财务数据趋势 (亿美元)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function loadCompanyNews(news) {
    const container = document.getElementById('news-container');
    container.innerHTML = '';

    news.forEach(item => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        newsItem.innerHTML = `
            <div class="news-content">
                <h3>${item}</h3>
                <p>这是关于该企业的最新动态和重要事件的详细描述。</p>
            </div>
            <div class="news-meta">
                <span class="news-date">2024-01-15</span>
                <a href="#" class="read-more">阅读详情</a>
            </div>
        `;
        container.appendChild(newsItem);
    });
}

function loadFounderQuotes(quotes) {
    const container = document.getElementById('quotes-container');
    container.innerHTML = '';

    quotes.forEach(quote => {
        const quoteCard = document.createElement('div');
        quoteCard.className = 'quote-card';
        quoteCard.innerHTML = `
            <div class="quote-icon">💬</div>
            <blockquote>${quote}</blockquote>
        `;
        container.appendChild(quoteCard);
    });
}