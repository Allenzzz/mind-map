// 简单的Bootstrap Toast工具函数
// 使用Bootstrap 5自带的toast组件

// 初始化toast容器
function initToastContainer() {
    // 如果容器已存在，直接返回
    if (document.getElementById('toast-container')) {
        return;
    }
    
    // 创建toast容器
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    
    document.body.appendChild(container);
}

// 显示toast
function showToast(type, message) {
    // 确保容器已初始化
    initToastContainer();
    
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    // 根据类型设置样式
    let bgClass = 'bg-primary';
    let icon = 'bi-info-circle';
    
    switch (type) {
        case 'success':
            bgClass = 'bg-success';
            icon = 'bi-check-circle';
            break;
        case 'warning':
            bgClass = 'bg-warning text-dark';
            icon = 'bi-exclamation-triangle';
            break;
        case 'error':
            bgClass = 'bg-danger';
            icon = 'bi-x-circle';
            break;
        case 'info':
        default:
            bgClass = 'bg-info';
            icon = 'bi-info-circle';
            break;
    }
    
    // 创建toast元素 - 简化版，只显示内容
    const toastId = 'toast-' + Date.now();
    const toast = document.createElement('div');
    toast.id = toastId;
    toast.className = `toast ${bgClass} text-white`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    toast.innerHTML = `
        <div class="toast-body d-flex align-items-center">
            <i class="bi ${icon} me-2"></i>
            <span class="flex-grow-1">${message}</span>
            <button type="button" class="btn-close btn-close-white ms-2" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    // 添加到容器
    container.appendChild(toast);
    
    // 使用Bootstrap初始化toast
    const bsToast = new bootstrap.Toast(toast, {
        animation: true,
        autohide: true,
        delay: 2000 // 2秒后自动关闭
    });
    
    // 显示toast
    bsToast.show();
    
    // toast隐藏后移除元素
    toast.addEventListener('hidden.bs.toast', function () {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    });
    
    return toast;
}

// 快捷方法
const toast = {
    success: (message) => showToast('success', message),
    warning: (message) => showToast('warning', message),
    error: (message) => showToast('error', message),
    info: (message) => showToast('info', message),
    
    // 兼容旧版alert
    alert: (message) => showToast('info', message),
    
    // 简单的confirm替代（使用Bootstrap modal）
    confirm: (message) => {
        return new Promise((resolve) => {
            // 创建modal元素
            const modalId = 'confirm-modal-' + Date.now();
            const modal = document.createElement('div');
            modal.id = modalId;
            modal.className = 'modal fade';
            modal.tabIndex = '-1';
            modal.setAttribute('aria-hidden', 'true');
            
            modal.innerHTML = `
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">确认</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            ${message}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                            <button type="button" class="btn btn-primary" id="confirm-ok">确定</button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // 初始化modal
            const bsModal = new bootstrap.Modal(modal);
            
            // 绑定确定按钮事件
            modal.querySelector('#confirm-ok').addEventListener('click', () => {
                bsModal.hide();
                resolve(true);
            });
            
            // modal隐藏后移除元素
            modal.addEventListener('hidden.bs.modal', () => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            });
            
            // 显示modal
            bsModal.show();
        });
    }
};

// 导出到全局
window.toast = toast;

// 初始化
document.addEventListener('DOMContentLoaded', initToastContainer);
