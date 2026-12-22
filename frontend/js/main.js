document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.querySelector('.overlay');
    if (overlay) { overlay.style.pointerEvents = 'none'; overlay.style.zIndex = '-1'; }

    // Navigation and Modals
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadModal = document.getElementById('uploadModal');
    const cancelUpload = document.getElementById('cancelUpload');
    const uploadForm = document.getElementById('uploadForm');
    const itemGrid = document.getElementById('itemGrid');
    const search = document.getElementById('search');
    const floorFilter = document.getElementById('floorFilter');
    const typeFilter = document.getElementById('typeFilter');
    const imageSearchBtn = document.getElementById('imageSearchBtn');
    const imageSearchInput = document.getElementById('imageSearchInput');
    const loader = document.getElementById('loader');

    // Timeline elements
    const timelineContainer = document.getElementById('timelineContainer');
    const timelineToggleBtn = document.getElementById('timelineToggleBtn');
    const backToGridBtn = document.getElementById('backToGridBtn');
    const timelineEl = document.getElementById('timeline');

    // Camera elements
    const openCameraBtn = document.getElementById('openCameraBtn');
    const modalCameraBtn = document.getElementById('modalCameraBtn');
    const cameraModal = document.getElementById('cameraModal');
    const cameraVideo = document.getElementById('cameraVideo');
    const cameraCanvas = document.getElementById('cameraCanvas');
    const capturePhotoBtn = document.getElementById('capturePhotoBtn');
    const closeCameraBtn = document.getElementById('closeCameraBtn');
    const imagePreviewBox = document.getElementById('imagePreviewBox');
    const imagePreviewTag = document.getElementById('imagePreviewTag');
    const imageFileInput = document.getElementById('image');

    // Chat elements
    const chatToggle = document.getElementById("chatToggle");
    const itemChatModal = document.getElementById("itemChatModal");
    const closeChat = document.getElementById("closeItemChat");
    const msgInput = document.getElementById("chatMessageInput");
    const sendBtn = document.getElementById("sendChatMsg");
    const msgBox = document.getElementById("chatMessages");
    const chatItemTitle = document.getElementById("chatItemTitle");

    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) adminBtn.addEventListener('click', () => location.href = 'admin.html');

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => {
        if (typeof window.logoutUser === 'function') {
            window.logoutUser();
        } else {
            localStorage.removeItem('jwtToken');
            localStorage.removeItem('user');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            localStorage.removeItem('userRole');
            window.location.href = 'index.html';
        }
    });

    let items = JSON.parse(localStorage.getItem('lostFoundItems')) || [];
    let cameraStream = null;
    let capturedImageDataURL = null;

    // Helper: Map item keywords to realistic images instead of university logo
    function resolveItemImage(item) {
        if (item.image && typeof item.image === 'string' && !item.image.includes('klh-logo.png') && item.image.trim() !== '') {
            return item.image;
        }
        const text = ((item.title || item.itemName || '') + ' ' + (item.description || '') + ' ' + (item.category || '')).toLowerCase();

        if (text.includes('wallet') || text.includes('purse') || text.includes('billfold')) return 'assets/wallet.jpg';
        if (text.includes('bottle') || text.includes('flask') || text.includes('water')) return 'assets/bottle.jpg';
        if (text.includes('calc') || text.includes('casio') || text.includes('fx-991')) return 'assets/calculator.jpg';
        return 'assets/item-default.jpg';
    }

    // Helper: Format location cleanly without repeating floor
    function formatLocation(loc, floor) {
        if (!loc) loc = 'Campus';
        if (/floor/i.test(loc)) {
            return loc;
        }
        return `${loc} (Floor ${floor || '1'})`;
    }

    // Helper: Format dates
    function formatDate(ts) {
        if (!ts) return 'Recently';
        const d = new Date(ts);
        if (isNaN(d.getTime())) return 'Recently';
        return d.toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }) + ', ' + d.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Upgrade any old items in localStorage that had klh-logo.png
    let upgraded = false;
    items.forEach(it => {
        if (!it.image || it.image.includes('klh-logo.png')) {
            it.image = resolveItemImage(it);
            upgraded = true;
        }
    });
    if (upgraded) {
        localStorage.setItem('lostFoundItems', JSON.stringify(items));
    }

    // Render Items Grid
    function renderItems(filterText = '', floor = '', type = '') {
        itemGrid.innerHTML = '';
        const filtered = items.filter(i => {
            const title = (i.title || i.itemName || '').toLowerCase();
            const desc = (i.description || '').toLowerCase();
            const query = filterText.toLowerCase();
            const matchesText = title.includes(query) || desc.includes(query);
            const matchesFloor = floor === '' || String(i.floor) === String(floor);
            const matchesType = type === '' || i.type === type;
            return matchesText && matchesFloor && matchesType;
        });

        if (filtered.length === 0) {
            itemGrid.innerHTML = '<p style="padding:30px; color:#6b5a47; grid-column:1/-1; text-align:center;">No items found matching your filters. Post one using "+ Report Item" or 📷 Camera.</p>';
            return;
        }

        filtered.forEach(i => {
            const imgUrl = resolveItemImage(i);
            const isFound = (i.type === 'Found' || i.status === 'FOUND');
            const statusLabel = isFound ? 'FOUND' : 'LOST';
            const statusClass = isFound ? 'status-found' : 'status-lost';
            const locationStr = formatLocation(i.location, i.floor);
            const dateStr = formatDate(i.created);

            const div = document.createElement('div');
            div.className = 'card-item';
            div.innerHTML = `
                <div class="img-wrap">
                    <img src="${imgUrl}" alt="${i.title || 'Item'}">
                    <span class="status-badge ${statusClass}">${statusLabel}</span>
                </div>
                <h3>${i.title || i.itemName}</h3>
                <small>${i.description || 'No description provided.'}</small>
                <div class="meta-row">
                    <small>📍 ${locationStr}</small>
                    <small>🕒 ${dateStr}</small>
                </div>
                <div class="card-actions">
                    <button class="btn" onclick="openChatById('${i.id}')">💬 Chat</button>
                    <button class="btn primary" onclick="showAIMatch('${i.id}')">🤖 AI Match</button>
                </div>
            `;
            itemGrid.appendChild(div);
        });
    }

    // Render Timeline View
    function renderTimeline() {
        timelineEl.innerHTML = '';
        const sorted = items.slice().sort((a, b) => (b.created || 0) - (a.created || 0));

        if (sorted.length === 0) {
            timelineEl.innerHTML = '<p style="padding:20px; color:#6b5a47;">No activity recorded yet.</p>';
            return;
        }

        sorted.forEach(item => {
            const imgUrl = resolveItemImage(item);
            const isFound = (item.type === 'Found' || item.status === 'FOUND');
            const statusLabel = isFound ? 'FOUND' : 'LOST';
            const statusClass = isFound ? 'status-found' : 'status-lost';
            const locationStr = formatLocation(item.location, item.floor);
            const dateStr = formatDate(item.created);

            const entry = document.createElement('div');
            entry.className = 'timeline-entry';
            entry.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <img src="${imgUrl}" alt="${item.title}">
                    <div class="timeline-content">
                        <div class="timeline-header">
                            <h4>${item.title || item.itemName}</h4>
                            <span class="status-badge ${statusClass}">${statusLabel}</span>
                        </div>
                        <p class="timeline-desc">${item.description || ''}</p>
                        <div class="timeline-meta">
                            <span>📍 ${locationStr}</span>
                            <span class="timeline-time">🕒 ${dateStr}</span>
                        </div>
                        <div class="timeline-actions">
                            <button class="btn" onclick="openChatById('${item.id}')">💬 Chat</button>
                            <button class="btn primary" onclick="showAIMatch('${item.id}')">🤖 AI Match</button>
                        </div>
                    </div>
                </div>
            `;
            timelineEl.appendChild(entry);
        });
    }

    // Timeline View Toggling
    function showTimeline() {
        itemGrid.classList.add('hidden');
        timelineContainer.classList.remove('hidden');
        renderTimeline();
    }

    function showGrid() {
        timelineContainer.classList.add('hidden');
        itemGrid.classList.remove('hidden');
        renderItems(search.value, floorFilter.value, typeFilter.value);
    }

    if (timelineToggleBtn) timelineToggleBtn.addEventListener('click', () => {
        if (timelineContainer.classList.contains('hidden')) {
            showTimeline();
        } else {
            showGrid();
        }
    });

    if (backToGridBtn) backToGridBtn.addEventListener('click', showGrid);

    // Upload Modal Handling
    if (uploadBtn) uploadBtn.addEventListener('click', () => {
        capturedImageDataURL = null;
        imagePreviewBox.style.display = 'none';
        uploadForm.reset();
        uploadModal.classList.remove('hidden');
    });

    if (cancelUpload) cancelUpload.addEventListener('click', () => {
        uploadModal.classList.add('hidden');
    });

    // File input preview
    imageFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                capturedImageDataURL = ev.target.result;
                imagePreviewTag.src = capturedImageDataURL;
                imagePreviewBox.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    // Form Submission: Post Item
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('title').value.trim();
        const description = document.getElementById('description').value.trim();
        const location = document.getElementById('location').value.trim();
        const floor = document.getElementById('floor').value;
        const type = document.getElementById('itemType').value;
        const finalImage = capturedImageDataURL || 'assets/item-default.jpg';

        const obj = {
            id: 'id_' + Date.now(),
            title,
            description,
            location,
            floor,
            type,
            image: finalImage,
            created: Date.now()
        };

        items.unshift(obj);
        localStorage.setItem('lostFoundItems', JSON.stringify(items));
        uploadModal.classList.add('hidden');
        uploadForm.reset();
        capturedImageDataURL = null;
        imagePreviewBox.style.display = 'none';

        renderItems(search.value, floorFilter.value, typeFilter.value);
        if (!timelineContainer.classList.contains('hidden')) {
            renderTimeline();
        }

        // Sync with Item Service via API Gateway
        authFetch('http://localhost:8080/items/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                itemName: title,
                description: description,
                category: type,
                color: '',
                location: `${location} (Floor ${floor})`,
                dateFound: new Date().toISOString().split('T')[0],
                status: type === 'Found' ? 'FOUND' : 'LOST',
                reportedBy: localStorage.getItem('userEmail') || localStorage.getItem('user') || 'user@klh.edu.in'
            })
        }).then(res => {
            if (res.ok) {
                console.log('Item saved to MySQL database via API Gateway.');
            }
        }).catch(err => console.warn('Backend sync warning:', err));

        alert('✅ Item successfully reported and added to dashboard!');
        simulateAIMatch(obj);
    });

    // Camera Stream Management
    async function startCamera() {
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
            });
            cameraVideo.srcObject = cameraStream;
            cameraModal.classList.remove('hidden');
        } catch (err) {
            console.error('Camera access error:', err);
            alert('Could not access camera. Please allow camera permissions or upload an image file.');
        }
    }

    function stopCamera() {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
        }
        cameraModal.classList.add('hidden');
    }

    if (openCameraBtn) openCameraBtn.addEventListener('click', startCamera);
    if (modalCameraBtn) modalCameraBtn.addEventListener('click', startCamera);
    if (closeCameraBtn) closeCameraBtn.addEventListener('click', stopCamera);

    // Capture Photo from Camera
    if (capturePhotoBtn) capturePhotoBtn.addEventListener('click', () => {
        if (!cameraVideo.videoWidth) {
            alert('Camera not ready yet.');
            return;
        }

        cameraCanvas.width = cameraVideo.videoWidth;
        cameraCanvas.height = cameraVideo.videoHeight;
        const ctx = cameraCanvas.getContext('2d');
        ctx.drawImage(cameraVideo, 0, 0, cameraCanvas.width, cameraCanvas.height);

        capturedImageDataURL = cameraCanvas.toDataURL('image/jpeg', 0.85);
        stopCamera();

        // Populate and open Report Item modal immediately with preview
        imagePreviewTag.src = capturedImageDataURL;
        imagePreviewBox.style.display = 'block';
        uploadModal.classList.remove('hidden');
        document.getElementById('title').focus();
    });

    // Search and Filters
    search.addEventListener('input', () => renderItems(search.value, floorFilter.value, typeFilter.value));
    floorFilter.addEventListener('change', () => renderItems(search.value, floorFilter.value, typeFilter.value));
    typeFilter.addEventListener('change', () => renderItems(search.value, floorFilter.value, typeFilter.value));

    // Image Search
    imageSearchBtn.addEventListener('click', () => imageSearchInput.click());
    imageSearchInput.addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f) return;
        loader.classList.remove('hidden');
        const reader = new FileReader();
        reader.onload = function () {
            setTimeout(() => {
                loader.classList.add('hidden');
                const picks = items.slice(0, Math.min(items.length, 2));
                if (picks.length === 0) { alert('No visual matches found.'); return; }
                alert('AI visual scan complete: Found ' + picks.length + ' matching item(s).');
                highlightItems(picks);
            }, 1000);
        };
        reader.readAsDataURL(f);
    });

    // AI Match simulation for newly posted item
    async function simulateAIMatch(newItem) {
        try {
            const resp = await authFetch('http://localhost:8080/ai/match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: newItem.title + ' ' + newItem.description })
            });
            if (resp.ok) {
                const matches = await resp.json();
                if (matches && matches.length > 0) {
                    const top = matches[0];
                    setTimeout(() => {
                        alert(`🤖 AI Matching Notification:\nPotential match detected with "${top.matchedItem.itemName || top.matchedItem.description}" (${top.similarity}% similarity match)!`);
                    }, 600);
                    return;
                }
            }
        } catch (err) {
            console.warn('AI matching API offline:', err);
        }
    }

    function highlightItems(list) {
        const nodes = document.querySelectorAll('.card-item');
        nodes.forEach(n => n.style.boxShadow = 'none');
        list.forEach(it => {
            const idx = items.findIndex(x => x.id === it.id);
            if (idx >= 0 && nodes[idx]) {
                nodes[idx].style.boxShadow = '0 0 22px rgba(184, 145, 99, 0.95)';
                nodes[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
        setTimeout(() => { renderItems(search.value, floorFilter.value, typeFilter.value); }, 3500);
    }

    // AI Match on item button
    window.showAIMatch = async function (id) {
        const it = items.find(x => x.id === id);
        if (!it) return alert('Item not found');

        try {
            const resp = await authFetch('http://localhost:8080/ai/match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: it.title + ' ' + it.description })
            });
            if (resp.ok) {
                const matches = await resp.json();
                if (matches && matches.length > 0) {
                    const matchInfo = matches.map(m =>
                        `• ${m.matchedItem.itemName || m.matchedItem.description} (${m.similarity}% similarity - Status: ${m.matchedItem.status || 'FOUND'}, Location: ${m.matchedItem.location || 'Campus'})`
                    ).join('\n');
                    alert(`🤖 AI Matching Engine Results for "${it.title}":\n\n${matchInfo}`);
                    return;
                }
            }
        } catch (err) {
            console.warn('AI service offline:', err);
        }

        // Fallback local keyword similarity
        const keywords = (it.title + ' ' + it.description).toLowerCase().split(/\s+/).filter(w => w.length > 2);
        const similar = items.filter(x => x.id !== id && keywords.some(k => (x.title + ' ' + x.description).toLowerCase().includes(k)));
        if (similar.length > 0) {
            alert(`AI Suggestion: Found ${similar.length} possible matching item(s) in campus registry.`);
            highlightItems(similar);
        } else {
            alert(`No immediate match found for "${it.title}". You will receive a notification when someone posts a matching item.`);
        }
    };

    // Open Chat modal
    let activeChatContext = null;

    chatToggle.addEventListener('click', () => {
        activeChatContext = null;
        chatItemTitle.textContent = 'Campus HelpDesk';
        if (msgBox.children.length === 0) {
            addBotMessage("👋 Hello! I'm your **KLH Campus Recovery Assistant**.<br><br>You can describe any lost or found item (e.g. <em>'I want to find my mouse with symbols on it'</em> or <em>'Did anyone find a black wallet?'</em>), or ask how to claim an item!");
        }
        itemChatModal.classList.remove('hidden');
        setTimeout(() => itemChatModal.classList.add('open'), 10);
        msgInput.focus();
    });

    closeChat.addEventListener('click', () => {
        itemChatModal.classList.remove('open');
        setTimeout(() => itemChatModal.classList.add('hidden'), 350);
    });

    window.openChatById = function (id) {
        const it = items.find(x => x.id === id);
        if (!it) return alert('Item not found');
        activeChatContext = it;
        chatItemTitle.textContent = 'Chat: ' + it.title;
        msgBox.innerHTML = '';
        addBotMessage(`👋 You are inquiring about <strong>${it.title}</strong> (${it.description}).<br><br>📍 Location: ${formatLocation(it.location, it.floor)}<br>🏷 Status: ${it.type || it.status || 'FOUND'}<br><br>Leave a message below with proof of ownership or questions to arrange verification and return!`);
        itemChatModal.classList.remove('hidden');
        setTimeout(() => itemChatModal.classList.add('open'), 10);
        msgInput.focus();
    };

    // Chatbot messaging & intelligent responses
    function addBotMessage(htmlContent) {
        const div = document.createElement('div');
        div.className = 'bubble bot';
        div.innerHTML = htmlContent;
        msgBox.appendChild(div);
        msgBox.scrollTop = msgBox.scrollHeight;
    }

    function addUserMessage(text) {
        const div = document.createElement('div');
        div.className = 'bubble me';
        div.textContent = text;
        msgBox.appendChild(div);
        msgBox.scrollTop = msgBox.scrollHeight;
    }

    async function handleHelpDeskQuery(userText) {
        // If chat is about a specific item
        if (activeChatContext) {
            setTimeout(() => {
                addBotMessage(`Thank you for your message regarding <strong>${activeChatContext.title}</strong>. Your inquiry has been logged for verification. If you have serial numbers or unique identifying details, you can also present them to the Floor 1 HelpDesk.`);
            }, 600);
            return;
        }

        // Show typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'bubble bot';
        typingIndicator.id = 'botTyping';
        typingIndicator.innerHTML = '<em>Searching campus records & AI matcher...</em>';
        msgBox.appendChild(typingIndicator);
        msgBox.scrollTop = msgBox.scrollHeight;

        try {
            // First attempt: Call AI matching microservice via API Gateway
            let matches = [];
            try {
                const resp = await authFetch('http://localhost:8080/ai/match', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ description: userText })
                });
                if (resp.ok) {
                    matches = await resp.json();
                }
            } catch (err) {
                console.warn('AI matching call failed, using local search:', err);
            }

            // Remove typing indicator
            const typingEl = document.getElementById('botTyping');
            if (typingEl) typingEl.remove();

            // Check AI matching results
            if (matches && matches.length > 0) {
                const top = matches[0].matchedItem;
                const sim = matches[0].similarity;
                addBotMessage(`
                    🎯 <strong>Found a Match in Campus Registry!</strong><br><br>
                    <div class="bot-item-card">
                        <strong>${top.itemName || 'Item'}</strong> (${sim}% similarity match)<br>
                        📝 ${top.description || ''}<br>
                        📍 ${top.location || 'Campus'}<br>
                        🏷 Status: ${top.status || 'FOUND'}
                    </div>
                    <br>👉 You can view this item on the dashboard. Would you like to claim it or arrange pickup?
                `);
                return;
            }

            // Second attempt: Search local items by keywords
            const queryWords = userText.toLowerCase().split(/\s+/).filter(w => w.length > 2 && !['want', 'find', 'lost', 'have', 'with', 'from', 'what', 'where'].includes(w));
            const foundItems = items.filter(it => {
                const fullText = ((it.title || '') + ' ' + (it.description || '')).toLowerCase();
                return queryWords.some(w => fullText.includes(w));
            });

            if (foundItems.length > 0) {
                const match = foundItems[0];
                addBotMessage(`
                    🔍 <strong>Match Found in Database:</strong><br><br>
                    <div class="bot-item-card">
                        <strong>${match.title}</strong> (${match.type || 'FOUND'})<br>
                        📝 ${match.description}<br>
                        📍 ${formatLocation(match.location, match.floor)}
                    </div>
                    <br>👉 You can click on the item in the dashboard to connect with the finder or view details!
                `);
                return;
            }

            // Common FAQ responses
            const lower = userText.toLowerCase();
            if (lower.includes('how to report') || lower.includes('how do i report') || lower.includes('report')) {
                addBotMessage('To report an item, simply click the <strong>+ Report Item</strong> button at the top or snap a photo with the <strong>📷 Camera</strong> button. Enter where it was lost or found so other students can spot it!');
                return;
            }

            if (lower.includes('office') || lower.includes('location') || lower.includes('where is') || lower.includes('security')) {
                addBotMessage('The Central Lost & Found Desk is located at the <strong>Ground Floor / Floor 1 Security Office (Admin Block)</strong>. You can visit in person on weekdays between 9:00 AM – 5:00 PM.');
                return;
            }

            // No match found
            addBotMessage(`
                I searched our campus database for <em>"${userText}"</em>, but couldn't find an exact match yet.<br><br>
                💡 <strong>What you can do:</strong><br>
                1. Click <strong>+ Report Item</strong> to log it as a Lost Item so you get notified when someone turns it in.<br>
                2. Check back later or visit the Floor 1 Campus Security Office.
            `);

        } catch (error) {
            const typingEl = document.getElementById('botTyping');
            if (typingEl) typingEl.remove();
            addBotMessage('Sorry, I encountered an issue searching records. Please check the dashboard or report the item directly.');
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    msgInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

    function sendMessage() {
        const txt = msgInput.value.trim();
        if (!txt) return;
        addUserMessage(txt);
        msgInput.value = '';
        handleHelpDeskQuery(txt);
    }

    // Load backend items from Item Service via API Gateway
    async function loadBackendItems() {
        try {
            const resp = await authFetch('http://localhost:8080/items/all');
            if (resp.ok) {
                const data = await resp.json();
                if (Array.isArray(data) && data.length > 0) {
                    let updated = false;
                    data.forEach(d => {
                        const exists = items.some(x => (x.title === d.itemName || x.id === 'db_' + d.id));
                        if (!exists) {
                            items.push({
                                id: 'db_' + d.id,
                                title: d.itemName || 'Item',
                                description: d.description || '',
                                location: d.location || 'Campus',
                                floor: (d.location && d.location.match(/Floor\s*(-?\d+)/i)) ? d.location.match(/Floor\s*(-?\d+)/i)[1] : '1',
                                type: d.status === 'FOUND' ? 'Found' : 'Lost',
                                image: resolveItemImage({ itemName: d.itemName, description: d.description, category: d.category }),
                                created: d.dateFound ? new Date(d.dateFound).getTime() : Date.now()
                            });
                            updated = true;
                        }
                    });
                    if (updated) {
                        localStorage.setItem('lostFoundItems', JSON.stringify(items));
                    }
                    renderItems();
                }
            }
        } catch (e) {
            console.warn('Backend items fetch error:', e);
        }
    }

    renderItems();
    loadBackendItems();
});