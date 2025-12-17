// 底部工具栏功能实现
// 依赖：mindMap, selectedNode 全局变量

let searchReplacePanelEl = null; // 用于缓存面板DOM

// 初始化底部工具栏
function initBottomToolbar() {
    if (!window.mindMap) {
        console.error('思维导图未初始化，无法初始化底部工具栏');
        return;
    }
    bindBottomToolbarEvents();
}

// 绑定底部工具栏事件
function bindBottomToolbarEvents() {
    document.getElementById('rootNodeBtn')?.addEventListener('click', handleRootNode);
    document.getElementById('zoomInBtn')?.addEventListener('click', handleZoomIn);
    document.getElementById('zoomOutBtn')?.addEventListener('click', handleZoomOut);
    document.getElementById('fitViewBtn')?.addEventListener('click', handleFitView);
    document.getElementById('resetViewBtn')?.addEventListener('click', handleResetView);
    document.getElementById('searchReplaceBtn')?.addEventListener('click', toggleSearchReplacePanel);
}

// ==================== 视图控制函数 ====================

function handleRootNode() {
    try {
        const root = window.mindMap.renderer.root;
        if (root) {
            window.mindMap.view.fit();
            root.active();
            window.selectedNode = root;
            updateZoomDisplay();
            window.toast.success('已回到根节点');
        } else {
            window.toast.warning('无法获取根节点');
        }
    } catch (error) {
        console.error('回到根节点失败:', error);
        window.toast.error('回到根节点失败');
    }
}

function handleZoomIn() {
    window.mindMap.view.enlarge();
    updateZoomDisplay();
}

function handleZoomOut() {
    window.mindMap.view.narrow();
    updateZoomDisplay();
}

function handleFitView() {
    window.mindMap.view.fit();
    window.toast.success('已适应视图');
}

function handleResetView() {
    window.mindMap.view.reset();
    updateZoomDisplay();
    window.toast.success('视图已重置');
}

function updateZoomDisplay() {
    const scale = window.mindMap.view.scale;
    const zoomPercent = Math.round(scale * 100);
    // // console.log(`当前缩放: ${zoomPercent}%`);
}

// ==================== 搜索功能函数 (最终版 - 官方API) ====================

// 模块局部变量，用于存储搜索状态
let _currentSearchIndex = 0;
let _searchTotal = 0;

function createSearchReplacePanel() {
    if (searchReplacePanelEl) return searchReplacePanelEl;
    const panel = document.createElement('div');
    panel.id = 'searchReplacePanel';
    panel.className = 'search-replace-panel';
    panel.innerHTML = `
        <div class="search-replace-header">
            <h6>查找替换</h6>
            <button class="search-replace-close">&times;</button>
        </div>
        <div class="search-replace-content">
            <div class="search-replace-group">
                <label class="search-replace-label">查找内容:</label>
                <input type="text" id="searchInput" class="search-replace-input" placeholder="输入要查找的文本...">
            </div>
            <div class="search-replace-group">
                <label class="search-replace-label">替换为:</label>
                <input type="text" id="replaceInput" class="search-replace-input" placeholder="输入替换文本...">
            </div>
            <div class="search-replace-actions">
                <button id="findBtn" class="search-replace-btn search-replace-btn-primary">查找</button>
                <button id="replaceOneBtn" class="search-replace-btn search-replace-btn-secondary">替换当前</button>
                <button id="replaceAllBtn" class="search-replace-btn search-replace-btn-primary">全部替换</button>
            </div>
            <div id="searchResults" class="search-replace-results"></div>
            <div id="searchNavigator" class="search-replace-navigator" style="display: none;">
                <button id="prevResultBtn" class="search-replace-nav-btn">上一个</button>
                <span class="search-replace-count">
                    <span id="currentResultIndex">1</span> / <span id="totalResults">0</span>
                </span>
                <button id="nextResultBtn" class="search-replace-nav-btn">下一个</button>
            </div>
        </div>
    `;
    document.body.appendChild(panel);
    searchReplacePanelEl = panel;
    bindSearchReplaceEvents();

    // 监听官方搜索事件来更新UI和内部状态
    if (window.mindMap && window.mindMap.search) {
        window.mindMap.on('search_info_change', (data) => {
            // console.log('search_info_change event fired:', data);
            const { total, currentIndex } = data;
            // 更新内部状态
            _searchTotal = total;
            _currentSearchIndex = currentIndex;

            // 更新UI
            const resultsDiv = searchReplacePanelEl.querySelector('#searchResults');
            const navigator = searchReplacePanelEl.querySelector('#searchNavigator');
            const hasResults = total > 0;
            
            resultsDiv.textContent = hasResults ? `找到 ${total} 个匹配项` : '未找到匹配项';
            navigator.style.display = hasResults ? 'flex' : 'none';

            if (hasResults) {
                if (typeof currentIndex === 'number' && currentIndex >= 0) {
                    searchReplacePanelEl.querySelector('#currentResultIndex').textContent = currentIndex + 1;
                }
                searchReplacePanelEl.querySelector('#totalResults').textContent = total;
            }

            // 更新按钮状态
            searchReplacePanelEl.querySelector('#prevResultBtn').disabled = !hasResults;
            searchReplacePanelEl.querySelector('#nextResultBtn').disabled = !hasResults;
            searchReplacePanelEl.querySelector('#replaceOneBtn').disabled = !hasResults;
            searchReplacePanelEl.querySelector('#replaceAllBtn').disabled = !hasResults;
        });
    }

    return panel;
}

function bindSearchReplaceEvents() {
    if (!searchReplacePanelEl) return;
    searchReplacePanelEl.querySelector('.search-replace-close')?.addEventListener('click', hideSearchReplacePanel);
    searchReplacePanelEl.querySelector('#findBtn')?.addEventListener('click', performFind);
    searchReplacePanelEl.querySelector('#replaceOneBtn')?.addEventListener('click', replaceCurrent);
    searchReplacePanelEl.querySelector('#replaceAllBtn')?.addEventListener('click', replaceAll);
    searchReplacePanelEl.querySelector('#prevResultBtn')?.addEventListener('click', goToPrevResult);
    searchReplacePanelEl.querySelector('#nextResultBtn')?.addEventListener('click', goToNextResult);
    searchReplacePanelEl.querySelector('#searchInput')?.addEventListener('keyup', handleSearchInputKeyup);
    document.addEventListener('click', function(e) {
        if (searchReplacePanelEl && searchReplacePanelEl.style.display === 'block' &&
            !e.target.closest('.search-replace-panel') &&
            !e.target.closest('#searchReplaceBtn')) {
            hideSearchReplacePanel();
        }
    });
    // console.log('Search/Replace panel event listeners bound.');
}

function toggleSearchReplacePanel() {
    const panel = searchReplacePanelEl || createSearchReplacePanel();
    if (panel && panel.style.display === 'block') {
        hideSearchReplacePanel();
    } else {
        showSearchReplacePanel();
    }
}

function showSearchReplacePanel() {
    const panel = createSearchReplacePanel();
    if (panel) {
        panel.style.display = 'block';
        panel.classList.add('show');
        setTimeout(() => {
            panel.querySelector('#searchInput')?.focus();
        }, 100);
    }
}

function hideSearchReplacePanel() {
    if (searchReplacePanelEl && searchReplacePanelEl.style.display === 'block') {
        // 关闭时清除搜索状态
        if (window.mindMap && window.mindMap.search) {
            window.mindMap.search.endSearch();
        }
        searchReplacePanelEl.style.display = 'none';
        searchReplacePanelEl.classList.remove('show');
        // 显式重置本地状态，确保下次打开时是干净的
        _currentSearchIndex = 0;
        _searchTotal = 0;
        // 清除UI显示
        const resultsDiv = searchReplacePanelEl.querySelector('#searchResults');
        const navigator = searchReplacePanelEl.querySelector('#searchNavigator');
        if (resultsDiv) resultsDiv.textContent = '';
        if (navigator) navigator.style.display = 'none';
        // 恢复默认计数显示
        searchReplacePanelEl.querySelector('#currentResultIndex').textContent = '1';
        searchReplacePanelEl.querySelector('#totalResults').textContent = '0';
    }
}

function handleSearchInputKeyup(e) {
    if (e.key === 'Enter') {
        performFind();
    } else if (e.key === 'Escape') {
        hideSearchReplacePanel();
    }
}

function performFind() {
    // console.log('performFind: Function called.');
    if (!window.mindMap || !window.mindMap.search || !searchReplacePanelEl) {
        // console.log('performFind: Conditions not met for search.', { mindMap: !!window.mindMap, search: !!(window.mindMap && window.mindMap.search), searchReplacePanelEl: !!searchReplacePanelEl });
        return;
    }
    const searchText = searchReplacePanelEl.querySelector('#searchInput').value.trim();
    if (!searchText) {
        window.toast.info('请输入查找内容');
        // console.log('performFind: No search text provided.');
        return;
    }
    // console.log('performFind: Calling mindMap.search.search with:', searchText);
    // 每次点击查找，都相当于查找下一个
    window.mindMap.search.search(searchText);
}

function goToPrevResult() {
    // console.log('goToPrevResult: Function called.');
    if (!window.mindMap || !window.mindMap.search || _searchTotal <= 0) {
        // console.log('goToPrevResult: Conditions not met for navigating previous.', { mindMap: !!window.mindMap, search: !!(window.mindMap && window.mindMap.search), _searchTotal, _currentSearchIndex });
        return;
    }
    // 计算上一个索引
    const newIndex = (_currentSearchIndex - 1 + _searchTotal) % _searchTotal;
    // console.log('goToPrevResult: Calculating newIndex:', newIndex, ' (current _currentSearchIndex:', _currentSearchIndex, ' _searchTotal:', _searchTotal, ')');
    // update currIndex
    searchReplacePanelEl.querySelector('#currentResultIndex').textContent = _currentSearchIndex;
    
    window.mindMap.search.jump(newIndex);
    _currentSearchIndex = newIndex===0 ?_searchTotal: newIndex;
}

function goToNextResult() {
    // console.log('goToNextResult: Function called.');
    if (!window.mindMap || !window.mindMap.search || !searchReplacePanelEl) {
        // console.log('goToNextResult: Conditions not met for navigating next.', { mindMap: !!window.mindMap, search: !!(window.mindMap && window.mindMap.search), searchReplacePanelEl: !!searchReplacePanelEl });
        return;
    }
    const searchText = searchReplacePanelEl.querySelector('#searchInput').value.trim();
    if (!searchText) {
        // console.log('goToNextResult: No search text provided.');
        return;
    }
    // console.log('goToNextResult: Calling mindMap.search.search with:', searchText);
    // 再次调用search会查找下一个
    window.mindMap.search.search(searchText);
}

function replaceCurrent() {
    if (!window.mindMap || !window.mindMap.search || !searchReplacePanelEl) return;
    const replaceText = searchReplacePanelEl.querySelector('#replaceInput').value;
    // 第二个参数为true代表替换后自动跳转到下一个
    window.mindMap.search.replace(replaceText, true);
}

function replaceAll() {
    if (!window.mindMap || !window.mindMap.search || !searchReplacePanelEl) return;
    const replaceText = searchReplacePanelEl.querySelector('#replaceInput').value;
    window.mindMap.search.replaceAll(replaceText);
}

window.bottomToolbar = {
    initBottomToolbar
};
