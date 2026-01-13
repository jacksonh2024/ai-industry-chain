// 产业页面逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const industryType = urlParams.get('type') || localStorage.getItem('selectedIndustry');

    if (industryType && window.industryData[industryType]) {
        loadIndustryData(industryType);
    } else {
        // 默认显示芯片产业
        loadIndustryData('芯片');
    }
});

function loadIndustryData(industryType) {
    const industry = window.industryData[industryType];

    if (!industry) {
        console.error('未找到产业数据:', industryType);
        return;
    }

    // 更新页面标题和描述
    document.getElementById('industry-name').textContent = industry.name;
    document.getElementById('industry-title').textContent = industry.name;
    document.getElementById('industry-description').textContent = industry.description;
    document.getElementById('market-size').textContent = industry.marketSize;
    document.getElementById('growth-rate').textContent = industry.growthRate;

    // 加载趋势
    loadTrends(industry.trends);

    // 加载企业
    loadCompanies(industry.keyCompanies);

    // 加载图表
    loadMarketChart(industryType);

    // 加载新闻
    loadIndustryNews(industryType);

    // 更新页面标题
    document.title = `${industry.name} - AI产业链分析平台`;
}

function loadTrends(trends) {
    const container = document.getElementById('trends-container');
    container.innerHTML = '';

    trends.forEach(trend => {
        const trendCard = document.createElement('div');
        trendCard.className = 'trend-card';
        trendCard.innerHTML = `
            <div class="trend-icon">📈</div>
            <h3>${trend}</h3>
            <p>该趋势正在 reshaping 该产业格局</p>
        `;
        container.appendChild(trendCard);
    });
}

function loadCompanies(companyIds) {
    const container = document.getElementById('companies-container');
    container.innerHTML = '';

    companyIds.forEach(companyId => {
        const company = window.companyData[companyId];
        if (company) {
            const companyCard = document.createElement('div');
            companyCard.className = 'company-card';
            companyCard.onclick = () => navigateToCompany(companyId);
            companyCard.innerHTML = `
                <div class="company-logo">${company.logo}</div>
                <h3>${company.name}</h3>
                <p class="company-desc">${company.description}</p>
                <div class="company-metrics">
                    <div class="metric">
                        <span class="value">${company.marketCap || company.valuation || 'N/A'}</span>
                        <span class="label">市值/估值</span>
                    </div>
                    <div class="metric">
                        <span class="value">${company.revenue || 'N/A'}</span>
                        <span class="label">营收</span>
                    </div>
                </div>
            `;
            container.appendChild(companyCard);
        }
    });
}

function loadMarketChart(industryType) {
    const ctx = document.getElementById('marketChart').getContext('2d');

    // 模拟市场数据
    const marketData = {
        '芯片': {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025E'],
            data: [2000, 2800, 3500, 4200, 5000, 5800]
        },
        '大模型': {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025E'],
            data: [500, 800, 1500, 2200, 3000, 4000]
        },
        '自动驾驶': {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025E'],
            data: [300, 500, 800, 1200, 2000, 2800]
        },
        '机器人': {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025E'],
            data: [800, 950, 1100, 1300, 1500, 1800]
        }
    };

    const data = marketData[industryType] || marketData['芯片'];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: '市场规模 (亿美元)',
                data: data.data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: '市场规模发展趋势'
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value + '亿';
                        }
                    }
                }
            }
        }
    });
}

function loadIndustryNews(industryType) {
    const container = document.getElementById('news-container');

    // 模拟新闻数据
    const newsData = {
        '芯片': [
            { title: '英伟达发布H200 AI芯片，性能提升30%', date: '2024-01-15', summary: '新款H200芯片采用台积电4nm工艺，AI算力大幅提升' },
            { title: '中国AI芯片产业加速发展，预计2025年突破千亿规模', date: '2024-01-10', summary: '国产AI芯片市场份额持续提升，多家企业获得重大突破' },
            { title: 'Arm架构AI芯片迎来爆发，移动端AI应用快速增长', date: '2024-01-05', summary: '基于Arm的AI芯片在智能手机和边缘计算领域优势明显' }
        ],
        '大模型': [
            { title: 'OpenAI GPT-5模型研发进展顺利，预计年内发布', date: '2024-01-12', summary: 'GPT-5将具备更强的推理能力和多模态理解' },
            { title: '国内大模型产业竞争激烈，百度、腾讯、阿里纷纷发力', date: '2024-01-08', summary: '多家企业发布自有大模型，应用场景不断拓展' },
            { title: '大模型应用市场爆发，企业级AI服务需求旺盛', date: '2024-01-03', summary: '大模型在客服、教育、医疗等领域的应用快速增长' }
        ],
        '自动驾驶': [
            { title: '特斯拉FSD v12版本发布，城市道路表现大幅提升', date: '2024-01-14', summary: '新版本采用端到端学习，处理复杂城市场景更优秀' },
            { title: 'Robotaxi商业化加速，多地开启试运营', date: '2024-01-09', summary: '百度Apollo、小马智行等企业Robotaxi服务进入商业化阶段' },
            { title: '自动驾驶卡车市场潜力巨大，预计2025年规模超百亿美元', date: '2024-01-01', summary: 'L4级自动驾驶卡车在港口、矿山等场景应用广泛' }
        ],
        '机器人': [
            { title: '人形机器人产业爆发，特斯拉Optimus完成重要里程碑', date: '2024-01-13', summary: 'Optimus原型机展示行走、抓取等基本功能' },
            { title: '协作机器人市场需求增长迅猛，工业应用场景拓展', date: '2024-01-07', summary: '协作机器人安全性高，在3C、汽车等行业应用广泛' },
            { title: '服务机器人市场规模持续扩大，养老医疗领域需求旺盛', date: '2024-01-02', summary: '服务机器人智能化水平提升，应用场景不断丰富' }
        ]
    };

    const news = newsData[industryType] || [];
    container.innerHTML = '';

    news.forEach(item => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <h3>${item.title}</h3>
            <p class="news-date">${item.date}</p>
            <p class="news-summary">${item.summary}</p>
            <a href="#" class="read-more">阅读全文</a>
        `;
        container.appendChild(newsCard);
    });
}

// 导航功能
function navigateToCompany(companyId) {
    localStorage.setItem('selectedCompany', companyId);
    window.location.href = `company.html?id=${companyId}`;
}