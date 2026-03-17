// SocialFlow Pro - AI社交媒体管理工具

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 SocialFlow Pro - AI社交媒体管理工具已加载');
    
    // 设置示例数据
    setupExampleData();
    
    // 绑定事件
    bindEvents();
});

// 设置示例数据
function setupExampleData() {
    // 这里可以设置一些示例数据
    console.log('📊 示例数据已设置');
}

// 绑定事件
function bindEvents() {
    // 绑定所有按钮点击事件
    document.querySelectorAll('button').forEach(btn => {
        const onclick = btn.getAttribute('onclick');
        if (onclick) {
            // 移除旧的onclick，用新的事件监听器
            btn.removeAttribute('onclick');
            const match = onclick.match(/(\w+)\(['"]([^'"]*)['"]\)/);
            if (match) {
                const funcName = match[1];
                const param = match[2];
                btn.addEventListener('click', () => {
                    window[funcName](param);
                });
            }
        }
    });
    
    console.log('✅ 所有事件已绑定');
}

// 开始免费试用
function startFreeTrial() {
    console.log('🎯 开始免费试用');
    
    // 创建试用注册表单
    const modalHtml = `
        <div class="trial-modal" id="trialModal">
            <div class="modal-overlay" onclick="closeModal()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-rocket"></i> 开始14天免费试用</h3>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <p style="color: #6b7280; margin-bottom: 24px; line-height: 1.6;">
                        填写以下信息，立即开始14天免费试用。无需信用卡。
                    </p>
                    
                    <div class="form-group">
                        <label for="trialName">姓名 *</label>
                        <input type="text" id="trialName" placeholder="请输入您的姓名" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="trialEmail">邮箱 *</label>
                        <input type="email" id="trialEmail" placeholder="请输入联系邮箱" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="trialBusiness">业务类型 *</label>
                        <select id="trialBusiness" required>
                            <option value="">请选择业务类型</option>
                            <option value="ecommerce">电商</option>
                            <option value="service">服务行业</option>
                            <option value="content">内容创作</option>
                            <option value="agency">营销机构</option>
                            <option value="other">其他</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="trialPlatforms">主要社交媒体平台 *</label>
                        <div class="platforms-grid">
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="wechat"> 微信
                            </label>
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="weibo"> 微博
                            </label>
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="douyin"> 抖音
                            </label>
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="xiaohongshu"> 小红书
                            </label>
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="instagram"> Instagram
                            </label>
                            <label class="platform-checkbox">
                                <input type="checkbox" name="platform" value="facebook"> Facebook
                            </label>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="trialGoals">主要目标</label>
                        <textarea id="trialGoals" placeholder="希望通过SocialFlow Pro实现什么目标？例如：节省时间、提升互动、增加粉丝等..." rows="3"></textarea>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeModal()">
                        <i class="fas fa-times"></i> 取消
                    </button>
                    <button class="btn btn-primary" onclick="submitTrial()">
                        <i class="fas fa-paper-plane"></i> 开始免费试用
                    </button>
                </div>
            </div>
        </div>
        
        <style>
            .trial-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                position: relative;
                background: white;
                border-radius: 20px;
                width: 90%;
                max-width: 500px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
                animation: slideUp 0.4s ease;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .modal-header {
                padding: 24px 32px;
                border-bottom: 1px solid #e5e7eb;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .modal-header h3 {
                margin: 0;
                color: #111827;
                font-size: 1.5rem;
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: #6b7280;
                cursor: pointer;
                padding: 8px;
                border-radius: 8px;
                transition: all 0.2s;
            }
            
            .modal-close:hover {
                background: #f3f4f6;
                color: #111827;
            }
            
            .modal-body {
                padding: 32px;
            }
            
            .form-group {
                margin-bottom: 24px;
            }
            
            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #374151;
                font-size: 0.95rem;
            }
            
            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 14px 16px;
                border: 2px solid #e5e7eb;
                border-radius: 12px;
                font-size: 1rem;
                transition: all 0.3s;
                font-family: inherit;
            }
            
            .form-group input:focus,
            .form-group select:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: #8b5cf6;
                box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
            }
            
            .platforms-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 12px;
                margin-top: 8px;
            }
            
            .platform-checkbox {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 12px;
                border: 2px solid #e5e7eb;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .platform-checkbox:hover {
                border-color: #8b5cf6;
                background: #f5f3ff;
            }
            
            .platform-checkbox input[type="checkbox"] {
                width: 18px;
                height: 18px;
                accent-color: #8b5cf6;
            }
            
            .modal-footer {
                padding: 24px 32px;
                border-top: 1px solid #e5e7eb;
                display: flex;
                gap: 16px;
            }
            
            .modal-footer .btn {
                flex: 1;
                padding: 16px;
                font-size: 1rem;
            }
            
            .btn-secondary {
                background: #f3f4f6;
                color: #374151;
                border: none;
                border-radius: 12px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            
            .btn-secondary:hover {
                background: #e5e7eb;
            }
        </style>
    `;
    
    // 添加到页面
    const modal = document.createElement('div');
    modal.innerHTML = modalHtml;
    document.body.appendChild(modal);
    
    // 设置示例数据
    setTimeout(() => {
        document.getElementById('trialName').value = '张先生';
        document.getElementById('trialEmail').value = 'contact@company.com';
        document.getElementById('trialBusiness').value = 'ecommerce';
        document.querySelectorAll('input[name="platform"]').forEach(cb => {
            if (['wechat', 'douyin', 'xiaohongshu'].includes(cb.value)) {
                cb.checked = true;
            }
        });
        document.getElementById('trialGoals').value = '希望通过SocialFlow Pro：\n1. 节省社交媒体管理时间（目前每周约15小时）\n2. 提升内容质量和互动率\n3. 系统化管理多个平台';
    }, 100);
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('trialModal');
    if (modal) {
        modal.remove();
    }
}

// 提交试用申请
function submitTrial() {
    const name = document.getElementById('trialName').value.trim();
    const email = document.getElementById('trialEmail').value.trim();
    const business = document.getElementById('trialBusiness').value;
    const platforms = Array.from(document.querySelectorAll('input[name="platform"]:checked')).map(cb => cb.value);
    const goals = document.getElementById('trialGoals').value.trim();
    
    // 验证必填字段
    if (!name || !email || !business || platforms.length === 0) {
        showNotification('请填写所有必填字段！', 'error');
        return;
    }
    
    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('请输入有效的邮箱地址！', 'error');
        return;
    }
    
    // 收集数据
    const trialData = {
        name: name,
        email: email,
        business: business,
        platforms: platforms,
        goals: goals || '未填写',
        timestamp: new Date().toISOString(),
        trial_start: new Date().toISOString(),
        trial_end: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    console.log('📨 提交试用申请:', trialData);
    
    // 关闭模态框
    closeModal();
    
    // 显示成功消息
    showNotification('✅ 试用申请提交成功！您的14天免费试用已开始。登录信息已发送到您的邮箱。', 'success');
    
    // 模拟发送到服务器
    setTimeout(() => {
        console.log('📤 试用数据已发送到服务器');
        
        // 在实际应用中，这里应该：
        // 1. 创建用户账户
        // 2. 发送欢迎邮件
        // 3. 设置试用期
        // 4. 开始跟踪使用情况
    }, 1000);
}

// 选择套餐
function selectPlan(plan) {
    console.log('🎯 选择套餐:', plan);
    
    const prices = {
        '基础版': '$19.99/月',
        '专业版': '$49.99/月',
        '企业版': '$99.99/月'
    };
    
    const features = {
        '基础版': ['3个社交媒体账号', '每天10条AI内容', '基础排期功能', '基础数据分析', '邮件支持'],
        '专业版': ['10个社交媒体账号', '每天50条AI内容', '智能排期优化', '高级数据分析', '团队协作功能', '优先支持'],
        '企业版': ['无限社交媒体账号', '无限AI内容生成', '自定义工作流', '企业级数据分析', '专属客户经理', 'API访问权限']
    };
    
    // 创建套餐选择确认
    const confirmHtml = `
        <div class="plan-modal" id="planModal">
            <div class="modal-overlay" onclick="closePlanModal()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-shopping-cart"></i> 确认订阅 ${plan}</h3>
                    <button class="modal-close" onclick="closePlanModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div style="text-align: center; margin-bottom: 24px;">
                        <div style="font-size: 2.5rem; font-weight: 800; color: #8b5cf6; margin-bottom: 8px;">
                            ${prices[plan]}
                        </div>
                        <div style="color: #6b7280; margin-bottom: 24px;">
                            按月订阅，随时取消
                        </div>
                    </div>
                    
                    <div style="background: #f9fafb; padding: 20px; border-radius: 12px; margin-bottom: 24px;">
                        <h4 style="margin-bottom: 12px; color: #374151;">包含功能：</h4>
                        <ul style="list-style: none; padding: 0;">
                            ${features[plan].map(feature => `
                                <li style="padding: 8px 0; border-bottom: 1px solid #e5e7eb; display: flex; align-items: center; gap: 10px;">
                                    <i class="fas fa-check" style="color: #10b981;"></i>
                                    ${feature}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    
                    <div class="form-group">
                        <label for="planEmail">付款邮箱 *</label>
                        <input type="email" id="planEmail" placeholder="请输入付款邮箱" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="planPayment">付款方式</label>
                        <select id="planPayment">
                            <option value="alipay">支付宝</option>
                            <option value="wechat">微信支付</option>
                            <option value="paypal">PayPal</option>
                            <option value="card">信用卡</option>
                        </select>
                    </div>
                    
                    <div style="background: #fef3c7; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
                        <div style="display: flex; align-items: center; gap: 10px; color: #92400e;">
                            <i class="fas fa-gift"></i>
                            <div>
                                <strong>限时优惠：</strong>前100名订阅用户享受首月50%折扣！
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closePlanModal()">
                        <i class="fas fa-times"></i> 取消
                    </button>
                    <button class="btn btn-primary" onclick="confirmSubscription('${plan}')">
                        <i class="fas fa-credit-card"></i> 立即支付
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // 添加到页面
    const modal = document.createElement('div');
    modal.innerHTML = confirmHtml;
    document.body.appendChild(modal);
    
    // 设置示例数据
    setTimeout(() => {
        document.getElementById('planEmail').value = 'contact@company.com';
    }, 100);
}

// 关闭套餐模态框
function closePlanModal() {
    const modal = document.getElementById('planModal');
    if (modal) {
        modal.remove();
    }
}

// 确认订阅
function confirmSubscription(plan) {
    const email = document.getElementById('planEmail').value.trim();
    const payment = document.getElementById('planPayment').value;
    
    if (!email) {
        showNotification('请输入付款邮箱！', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('请输入有效的邮箱地址！', 'error');
        return;
    }
    
    const subscriptionData = {
        plan: plan,
        email: email,
