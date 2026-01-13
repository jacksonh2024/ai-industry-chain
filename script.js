// 页面导航功能
function navigateToIndustry(industry) {
    // 存储选择的产业到localStorage
    localStorage.setItem('selectedIndustry', industry);

    // 跳转到产业页面
    window.location.href = `industry.html?type=${encodeURIComponent(industry)}`;
}

function navigateToCompany(companyId) {
    // 存储选择的企业到localStorage
    localStorage.setItem('selectedCompany', companyId);

    // 跳转到企业页面
    window.location.href = `company.html?id=${companyId}`;
}

// 平滑滚动到页面部分
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// 导航链接点击事件
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // 移除所有active类
            navLinks.forEach(l => l.classList.remove('active'));
            // 添加active类到当前点击的链接
            this.classList.add('active');

            scrollToSection(targetId);
        });
    });

    // 如果有URL hash，滚动到对应部分
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        setTimeout(() => scrollToSection(targetId), 100);
    }
});

// AI产业链数据
const industryData = {
    '芯片': {
        name: '芯片产业',
        description: 'AI计算的核心硬件，包括GPU、TPU、FPGA等专用芯片',
        marketSize: '$5000亿+',
        growthRate: '25%',
        keyCompanies: ['nvidia', 'amd', 'intel', 'qualcomm', 'google'],
        trends: [
            'GPU算力持续提升',
            '专用AI芯片快速发展',
            '芯片自主可控成为重点'
        ]
    },
    '大模型': {
        name: '大模型产业',
        description: '基于深度学习的AI大模型，包括语言模型、视觉模型等',
        marketSize: '$3000亿+',
        growthRate: '40%',
        keyCompanies: ['openai', 'google', 'meta', 'baidu', 'tencent'],
        trends: [
            '多模态大模型成为主流',
            '模型压缩和部署优化',
            '行业专用模型定制化'
        ]
    },
    '自动驾驶': {
        name: '自动驾驶产业',
        description: 'L4/L5级自动驾驶技术及解决方案',
        marketSize: '$2000亿+',
        growthRate: '30%',
        keyCompanies: ['tesla', 'waymo', 'cruise', 'baidu', 'pony.ai'],
        trends: [
            '端到端驾驶模型',
            '城市NOA大规模部署',
            'Robotaxi商业化运营'
        ]
    },
    '机器人': {
        name: '机器人产业',
        description: '工业机器人、服务机器人、协作机器人等',
        marketSize: '$1500亿+',
        growthRate: '20%',
        keyCompanies: ['fanuc', 'abb', 'kuka', 'boston_dynamics', 'unitree'],
        trends: [
            '人形机器人快速迭代',
            'AI+机器人深度融合',
            '机器人成本持续下降'
        ]
    }
};

// 企业数据
const companyData = {
    'nvidia': {
        name: '英伟达 (NVIDIA)',
        fullName: 'NVIDIA Corporation',
        logo: 'NVDA',
        description: '全球领先的GPU和AI芯片制造商',
        founded: '1993年',
        headquarters: '美国加州圣克拉拉',
        marketCap: '$3.5万亿',
        revenue: '$269.1亿 (2024财年)',
        employees: '29,600',
        ceo: '黄仁勋 (Jensen Huang)',
        business: [
            'GPU图形处理器',
            'AI芯片 (H100, A100)',
            '数据中心解决方案',
            '游戏硬件',
            '自动驾驶平台'
        ],
        financials: {
            revenue: '$269.1亿',
            profit: '$122.3亿',
            debt: '$97.1亿',
            cash: '$73.1亿'
        },
        strategy: '成为AI计算基础设施的领导者，通过GPU加速AI应用，推动AI创新',
        recentNews: [
            '2024年第三季度营收突破260亿美元',
            '推出H200 AI芯片，性能大幅提升',
            '与微软、谷歌等巨头深化AI合作',
            '在中国市场份额持续增长'
        ],
        founderQuotes: [
            '"AI将成为人类历史上最重要的技术革命"',
            '"计算是AI时代的石油"',
            '"我们正处于AI黄金时代的开端"'
        ]
    },
    'openai': {
        name: 'OpenAI',
        fullName: 'OpenAI L.P.',
        logo: 'OpenAI',
        description: '领先的AI大模型和生成式AI公司',
        founded: '2015年',
        headquarters: '美国加州旧金山',
        valuation: '$800亿+',
        revenue: '约$20亿 (2024年)',
        employees: '约1,000',
        ceo: 'Sam Altman',
        business: [
            'GPT系列大语言模型',
            'DALL-E图像生成',
            'ChatGPT聊天机器人',
            'API服务',
            '企业解决方案'
        ],
        financials: {
            revenue: '$20亿+',
            funding: '$113亿',
            valuation: '$800亿+'
        },
        strategy: '构建安全可控的通用人工智能，推动AI向善发展',
        recentNews: [
            'GPT-4o模型发布，多模态能力增强',
            'ChatGPT用户突破2亿',
            '与多家企业签署AI合作协议',
            '开源部分AI模型和技术'
        ],
        founderQuotes: [
            '"AI应该造福全人类，而不是少数人"',
            '"我们需要负责任地开发AI技术"',
            '"AGI是人类文明的下一个重大里程碑"'
        ]
    },
    'tesla': {
        name: '特斯拉 (Tesla)',
        fullName: 'Tesla, Inc.',
        logo: 'TSLA',
        description: '电动汽车和自动驾驶技术领导者',
        founded: '2003年',
        headquarters: '美国德克萨斯州奥斯汀',
        marketCap: '$6000亿+',
        revenue: '$967亿 (2024年)',
        employees: '约140,000',
        ceo: '埃隆·马斯克 (Elon Musk)',
        business: [
            '电动汽车 (Model S, Model 3, Model Y)',
            '太阳能电池板和储能系统',
            '自动驾驶 (FSD)',
            '机器人 (Optimus)',
            '超级充电网络'
        ],
        financials: {
            revenue: '$967亿',
            profit: '$149亿',
            debt: '$85亿',
            cash: '$306亿'
        },
        strategy: '加速世界向可持续能源转型，通过AI和机器人技术重塑交通和能源产业',
        recentNews: [
            'FSD Supervised v12版本发布',
            'Cybertruck开始量产交付',
            'Optimus人形机器人原型展示',
            '中国工厂产能持续提升'
        ],
        founderQuotes: [
            '"特斯拉的使命是加速世界向可持续能源的转变"',
            '"自动驾驶将比人类驾驶更安全"',
            '"机器人将是下一个重大产业变革"'
        ]
    }
};

// 导出数据供其他页面使用
window.industryData = industryData;
window.companyData = companyData;