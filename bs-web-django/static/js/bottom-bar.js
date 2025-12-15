// 底部工具栏功能实现
// 依赖：mindMap, selectedNode 全局变量

// 初始化底部工具栏
function initBottomToolbar() {
    if (!window.mindMap) {
        console.error('思维导图未初始化，无法初始化底部工具栏');
        return;
    }
    
    // console.log('初始化底部工具栏...');
    
    // 绑定底部工具栏事件
    bindBottomToolbarEvents();
    
    // 初始化搜索功能
    initSearchFunction();
}

// 绑定底部工具栏事件
function bindBottomToolbarEvents() {
    // 视图控制按钮
    document.getElementById('rootNodeBtn')?.addEventListener('click', handleRootNode);
    document.getElementById('zoomInBtn')?.addEventListener('click', handleZoomIn);
    document.getElementById('zoomOutBtn')?.addEventListener('click', handleZoomOut);
    document.getElementById('fitViewBtn')?.addEventListener('click', handleFitView);
    document.getElementById('resetViewBtn')?.addEventListener('click', handleResetView);
    
    // 查找替换按钮
    document.getElementById('searchReplaceBtn')?.addEventListener('click', toggleSearchReplacePanel);
}

// 初始化搜索功能
function initSearchFunction() {
    // 绑定查找替换面板事件
    bindSearchReplaceEvents();
}

// ==================== 视图控制函数 ====================

// 回到根节点
function handleRootNode() {
    try {
        // 获取根节点
        const root = window.mindMap.renderer.root;
        if (root) {
            // 使用SimpleMindMap的fit方法来自适应根节点
            window.mindMap.view.fit();
            
            // 选中根节点 - 使用节点的active()方法
            root.active();
            window.selectedNode = root;

            // 更新缩放显示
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

// 放大
function handleZoomIn() {
    window.mindMap.view.enlarge();
    updateZoomDisplay();
}

// 缩小
function handleZoomOut() {
    window.mindMap.view.narrow();
    updateZoomDisplay();
}

// 适应视图
function handleFitView() {
    window.mindMap.view.fit();
    window.toast.success('已适应视图');
}

// 重置视图
function handleResetView() {
    window.mindMap.view.reset();
    updateZoomDisplay();
    window.toast.success('视图已重置');
}

// 更新缩放显示
function updateZoomDisplay() {
    const scale = window.mindMap.view.scale;
    const zoomPercent = Math.round(scale * 100);
    
    // 可以在这里添加缩放百分比显示
    // console.log(`当前缩放: ${zoomPercent}%`);
}

// ==================== 搜索功能函数 ====================

// 搜索框按键处理
function handleSearchKeyup(e) {
    if (e.key === 'Enter') {
        performSearch();
    } else if (e.key === 'Escape') {
        clearSearch();
    }
}

// 搜索框获得焦点
function handleSearchFocus() {
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.classList.add('search-focused');
    }
}

// 搜索框失去焦点
function handleSearchBlur() {
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.classList.remove('search-focused');
    }
}

// 执行搜索
function performSearch() {
    const searchBox = document.getElementById('searchBox');
    if (!searchBox) return;
    
    const searchText = searchBox.value.trim();
    if (!searchText) {
        clearSearch();
        return;
    }
    
    // console.log(`搜索: ${searchText}`);
    
    // 执行搜索
    const results = window.mindMap.search(searchText);
    
    if (results.length === 0) {
        window.toast.warning(`未找到包含"${searchText}"的节点`);
        return;
    }
    
    // 显示搜索结果
    showSearchResults(results, searchText);
    
    // 聚焦到第一个结果
    if (results.length > 0) {
        // 使用SimpleMindMap的内置方法来聚焦节点
        try {
            // 先选中节点 - 使用节点的active()方法
            results[0].active();
            window.selectedNode = results[0];
            
            // 然后使用fit方法适应视图
            window.mindMap.view.fit();
        } catch (error) {
            console.error('聚焦搜索结果失败:', error);
            // 如果fit方法失败，尝试使用其他方法
            window.selectedNode = results[0];
        }
    }
}

// 清除搜索
function clearSearch() {
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.value = '';
    }
    
    // 隐藏搜索结果面板
    const resultsPanel = document.getElementById('searchResultsPanel');
    if (resultsPanel) {
        resultsPanel.style.display = 'none';
    }
}

// 绑定查找替换面板事件
function bindSearchReplaceEvents() {
    // 绑定面板事件
    const closeBtn = document.querySelector('.search-replace-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', hideSearchReplacePanel);
    }
    
    // 绑定搜索相关事件
    const findBtn = document.getElementById('findBtn');
    if (findBtn) {
        findBtn.addEventListener('click', performFind);
    }
    
    const replaceOneBtn = document.getElementById('replaceOneBtn');
    if (replaceOneBtn) {
        replaceOneBtn.addEventListener('click', replaceCurrent);
    }
    
    const replaceAllBtn = document.getElementById('replaceAllBtn');
    if (replaceAllBtn) {
        replaceAllBtn.addEventListener('click', replaceAll);
    }
    
    const prevResultBtn = document.getElementById('prevResultBtn');
    if (prevResultBtn) {
        prevResultBtn.addEventListener('click', goToPrevResult);
    }
    
    const nextResultBtn = document.getElementById('nextResultBtn');
    if (nextResultBtn) {
        nextResultBtn.addEventListener('click', goToNextResult);
    }
    
    // 绑定输入框事件
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', handleSearchInputKeyup);
    }
    
    // 点击外部关闭面板
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-replace-panel') && !e.target.closest('#searchReplaceBtn')) {
            hideSearchReplacePanel();
        }
    });
}

// 切换查找替换面板显示/隐藏
function toggleSearchReplacePanel() {
    const panel = document.getElementById('searchReplacePanel');
    if (panel && panel.style.display === 'block') {
        hideSearchReplacePanel();
    } else {
        showSearchReplacePanel();
    }
}

// 显示查找替换面板
function showSearchReplacePanel() {
    const panel = document.getElementById('searchReplacePanel');
    if (panel) {
        panel.style.display = 'block';
        panel.classList.add('show');
        
        // 聚焦到搜索输入框
        setTimeout(() => {
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }, 100);
    }
}

// 隐藏查找替换面板
function hideSearchReplacePanel() {
    const panel = document.getElementById('searchReplacePanel');
    if (panel) {
        panel.style.display = 'none';
        panel.classList.remove('show');
        clearSearchResults();
    }
}

// 处理搜索输入框按键
function handleSearchInputKeyup(e) {
    if (e.key === 'Enter') {
        performFind();
    } else if (e.key === 'Escape') {
        hideSearchReplacePanel();
    }
}

// 执行查找
function performFind() {
    const searchText = document.getElementById('searchInput').value.trim();
    if (!searchText) {
        clearSearchResults();
        return;
    }
    
    // 执行搜索
    const results = window.mindMap.search(searchText);
    
    if (results.length === 0) {
        showSearchResults([], searchText);
        return;
    }
    
    showSearchResults(results, searchText);
}

// 显示搜索结果
function showSearchResults(results, searchText) {
    const resultsDiv = document.getElementById('searchResults');
    const navigator = document.getElementById('searchNavigator');
    
    // 更新结果数量
    const totalResults = results.length;
    const currentResult = totalResults > 0 ? 1 : 0;
    
    // 显示结果信息
    if (totalResults === 0) {
        resultsDiv.textContent = `未找到包含"${searchText}"的节点`;
        resultsDiv.classList.add('show');
        navigator.style.display = 'none';
    } else {
        resultsDiv.textContent = `找到 ${totalResults} 个匹配项`;
        resultsDiv.classList.add('show');
        navigator.style.display = 'flex';
        
        // 更新导航器
        document.getElementById('currentResultIndex').textContent = currentResult;
        document.getElementById('totalResults').textContent = totalResults;
    }
    
    // 保存搜索结果
    window.currentSearchResults = results;
    window.currentSearchIndex = 0;
    window.currentSearchText = searchText;
    
    // 跳转到第一个结果
    if (results.length > 0) {
        goToSearchResult(0);
    }
    
    // 更新按钮状态
    updateNavigationButtons();
}

// 清除搜索结果
function clearSearchResults() {
    const resultsDiv = document.getElementById('searchResults');
    const navigator = document.getElementById('searchNavigator');
    
    resultsDiv.classList.remove('show');
    navigator.style.display = 'none';
    
    window.currentSearchResults = null;
    window.currentSearchIndex = 0;
    window.currentSearchText = '';
}

// 跳转到指定搜索结果
function goToSearchResult(index) {
    if (!window.currentSearchResults || index < 0 || index >= window.currentSearchResults.length) {
        return;
    }
    
    const node = window.currentSearchResults[index];
    if (node) {
        try {
            node.active();
            window.selectedNode = node;
            window.mindMap.view.fit();
            
            window.currentSearchIndex = index;
            
            // 更新导航器显示
            document.getElementById('currentResultIndex').textContent = index + 1;
            
            // 更新按钮状态
            updateNavigationButtons();
        } catch (error) {
            console.error('跳转搜索结果失败:', error);
        }
    }
}

// 跳转到上一个结果
function goToPrevResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    let newIndex = window.currentSearchIndex - 1;
    if (newIndex < 0) {
        newIndex = window.currentSearchResults.length - 1;
    }
    
    goToSearchResult(newIndex);
}

// 跳转到下一个结果
function goToNextResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    let newIndex = window.currentSearchIndex + 1;
    if (newIndex >= window.currentSearchResults.length) {
        newIndex = 0;
    }
    
    goToSearchResult(newIndex);
}

// 更新导航按钮状态
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevResultBtn');
    const nextBtn = document.getElementById('nextResultBtn');
    const replaceOneBtn = document.getElementById('replaceOneBtn');
    const replaceAllBtn = document.getElementById('replaceAllBtn');
    
    const hasResults = window.currentSearchResults && window.currentSearchResults.length > 0;
    
    prevBtn.disabled = !hasResults;
    nextBtn.disabled = !hasResults;
    replaceOneBtn.disabled = !hasResults;
    replaceAllBtn.disabled = !hasResults;
}

// 替换当前结果
function replaceCurrent() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    const replaceText = document.getElementById('replaceInput').value;
    const currentNode = window.currentSearchResults[window.currentSearchIndex];
    
    if (currentNode && currentNode.data) {
        // 更新节点文本
        currentNode.data.text = replaceText;
        
        // 触发重新渲染
        window.mindMap.render();
        
        window.toast.success('已替换当前节点');
        
        // 移除当前结果并跳转到下一个
        window.currentSearchResults.splice(window.currentSearchIndex, 1);
        
        if (window.currentSearchResults.length === 0) {
            clearSearchResults();
            window.toast.success('已替换所有匹配项');
        } else {
            if (window.currentSearchIndex >= window.currentSearchResults.length) {
                window.currentSearchIndex = 0;
            }
            goToSearchResult(window.currentSearchIndex);
        }
    }
}

// 全部替换
function replaceAll() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    const replaceText = document.getElementById('replaceInput').value;
    const resultsCount = window.currentSearchResults.length;
    
    // 替换所有匹配节点
    window.currentSearchResults.forEach(node => {
        if (node && node.data) {
            node.data.text = replaceText;
        }
    });
    
    // 触发重新渲染
    window.mindMap.render();
    
    // 清除搜索结果
    clearSearchResults();
    
    window.toast.success(`已替换 ${resultsCount} 个节点`);
}

// 显示搜索结果
function showSearchResults(results, searchText) {
    const resultsPanel = document.getElementById('searchResultsPanel');
    const resultsList = document.getElementById('searchResultsList');
    
    if (!resultsPanel || !resultsList) return;
    
    // 更新结果数量显示
    const header = resultsPanel.querySelector('.panel-header h5');
    if (header) {
        header.textContent = `搜索结果 (${results.length}个)`;
    }
    
    // 生成结果列表
    let html = '';
    results.forEach((node, index) => {
        const nodeText = node.data?.text || '未命名节点';
        const cleanText = nodeText.replace(/<[^>]*>/g, '');
        const highlightedText = highlightText(cleanText, searchText);
        
        html += `
            <div class="search-result-item" data-index="${index}" data-node-id="${node.data?.uid || ''}">
                <div class="result-index">${index + 1}</div>
                <div class="result-content">
                    <div class="result-text">${highlightedText}</div>
                    <div class="result-path">${getNodePath(node)}</div>
                </div>
                <button class="btn btn-sm btn-outline-primary goto-result">定位</button>
            </div>
        `;
    });
    
    resultsList.innerHTML = html;
    
    // 绑定结果项点击事件
    resultsList.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function(e) {
            if (!e.target.classList.contains('goto-result')) {
                const index = parseInt(this.getAttribute('data-index'));
                gotoSearchResult(index);
            }
        });
    });
    
    // 绑定定位按钮事件
    resultsList.querySelectorAll('.goto-result').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const item = this.closest('.search-result-item');
            const index = parseInt(item.getAttribute('data-index'));
            gotoSearchResult(index);
        });
    });
    
    // 显示面板
    resultsPanel.style.display = 'block';
    
    // 保存当前搜索结果
    window.currentSearchResults = results;
    window.currentSearchIndex = 0;
    window.currentSearchText = searchText;
    
    // 高亮第一个结果
    highlightCurrentResult(0);
}

// 高亮文本
function highlightText(text, searchText) {
    if (!searchText) return text;
    
    const regex = new RegExp(`(${escapeRegExp(searchText)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// 转义正则表达式特殊字符
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 获取节点路径
function getNodePath(node) {
    if (!node) return '';
    
    const path = [];
    let currentNode = node;
    
    // 向上遍历获取路径
    while (currentNode && currentNode.data) {
        const text = currentNode.data.text || '未命名节点';
        const cleanText = text.replace(/<[^>]*>/g, '').substring(0, 20);
        path.unshift(cleanText);
        
        // 获取父节点（这里需要根据实际API调整）
        // 由于SimpleMindMap API限制，可能需要其他方式获取父节点
        break; // 暂时只显示当前节点
    }
    
    return path.join(' → ');
}

// 跳转到搜索结果
function gotoSearchResult(index) {
    if (!window.currentSearchResults || index < 0 || index >= window.currentSearchResults.length) {
        return;
    }
    
    const node = window.currentSearchResults[index];
    if (node) {
        try {
            // 使用SimpleMindMap的内置方法来聚焦节点
            node.active();
            window.selectedNode = node;
            
            // 使用fit方法适应视图
            window.mindMap.view.fit();
            
            highlightCurrentResult(index);
            window.currentSearchIndex = index;
        } catch (error) {
            console.error('跳转搜索结果失败:', error);
            // 如果fit方法失败，至少选中节点
            window.selectedNode = node;
            highlightCurrentResult(index);
            window.currentSearchIndex = index;
        }
    }
}

// 显示上一个结果
function showPrevResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    let newIndex = window.currentSearchIndex - 1;
    if (newIndex < 0) {
        newIndex = window.currentSearchResults.length - 1;
    }
    
    gotoSearchResult(newIndex);
}

// 显示下一个结果
function showNextResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) {
        return;
    }
    
    let newIndex = window.currentSearchIndex + 1;
    if (newIndex >= window.currentSearchResults.length) {
        newIndex = 0;
    }
    
    gotoSearchResult(newIndex);
}

// 高亮当前结果
function highlightCurrentResult(index) {
    const resultsList = document.getElementById('searchResultsList');
    if (!resultsList) return;
    
    // 移除所有高亮
    resultsList.querySelectorAll('.search-result-item').forEach(item => {
        item.classList.remove('current-result');
    });
    
    // 高亮当前结果
    const currentItem = resultsList.querySelector(`.search-result-item[data-index="${index}"]`);
    if (currentItem) {
        currentItem.classList.add('current-result');
        currentItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ==================== 其他功能函数 ====================

// 创建缩放控制面板
function createZoomControlPanel() {
    const panel = document.createElement('div');
    panel.id = 'zoomControlPanel';
    panel.className = 'zoom-control-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>缩放控制</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
            <div class="zoom-display">
                <span id="zoomPercent">100%</span>
            </div>
            <div class="zoom-slider">
                <input type="range" id="zoomSlider" min="10" max="500" value="100">
            </div>
            <div class="zoom-presets">
                <button class="btn btn-sm btn-outline-secondary" data-zoom="50">50%</button>
                <button class="btn btn-sm btn-outline-secondary" data-zoom="100">100%</button>
                <button class="btn btn-sm btn-outline-secondary" data-zoom="150">150%</button>
                <button class="btn btn-sm btn-outline-secondary" data-zoom="200">200%</button>
            </div>
            <div class="panel-actions">
                <button id="zoomToSelection" class="btn btn-sm btn-primary">缩放到选中节点</button>
                <button id="zoomToFit" class="btn btn-sm btn-secondary">适应画布</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    // 绑定缩放滑块事件
    const zoomSlider = document.getElementById('zoomSlider');
    if (zoomSlider) {
        zoomSlider.addEventListener('input', function() {
            const zoomPercent = this.value;
            document.getElementById('zoomPercent').textContent = zoomPercent + '%';
        });
        
        zoomSlider.addEventListener('change', function() {
            const scale = parseInt(this.value) / 100;
            window.mindMap.view.setScale(scale);
        });
    }
    
    // 绑定预设按钮事件
    panel.querySelectorAll('.zoom-presets button').forEach(btn => {
        btn.addEventListener('click', function() {
            const zoom = parseInt(this.getAttribute('data-zoom'));
            const scale = zoom / 100;
            window.mindMap.view.setScale(scale);
            document.getElementById('zoomSlider').value = zoom;
            document.getElementById('zoomPercent').textContent = zoom + '%';
        });
    });
    
    // 绑定其他按钮事件
    document.getElementById('zoomToSelection')?.addEventListener('click', zoomToSelection);
    document.getElementById('zoomToFit')?.addEventListener('click', zoomToFit);
}

// 缩放到选中节点
function zoomToSelection() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    try {
        // 使用SimpleMindMap的内置方法来聚焦节点
        // 先使用fit方法适应视图，然后放大
        window.mindMap.view.fit();
        
        // 然后放大到150%
        window.mindMap.view.setScale(1.5);
        
        // 更新缩放控制面板
        document.getElementById('zoomSlider').value = 150;
        document.getElementById('zoomPercent').textContent = '150%';
        
        window.toast.success('已缩放到选中节点');
    } catch (error) {
        console.error('缩放到选中节点失败:', error);
        window.toast.error('缩放到选中节点失败');
    }
}

// 适应画布
function zoomToFit() {
    window.mindMap.view.fit();
    window.toast.success('已适应画布');
}

// 显示缩放控制面板
function showZoomControlPanel() {
    const panel = document.getElementById('zoomControlPanel');
    if (!panel) {
        createZoomControlPanel();
    }
    
    // 更新当前缩放值
    const scale = window.mindMap.view.scale;
    const zoomPercent = Math.round(scale * 100);
    
    document.getElementById('zoomSlider').value = zoomPercent;
    document.getElementById('zoomPercent').textContent = zoomPercent + '%';
    
    // 显示面板
    panel.style.display = 'block';
}

// 导出函数
window.bottomToolbar = {
    initBottomToolbar,
    bindBottomToolbarEvents,
    initSearchFunction,
    handleRootNode,
    handleZoomIn,
    handleZoomOut,
    handleFitView,
    handleResetView,
    performSearch,
    clearSearch,
    showSearchResults,
    gotoSearchResult,
    showPrevResult,
    showNextResult,
    showZoomControlPanel,
    zoomToSelection,
    zoomToFit
};
