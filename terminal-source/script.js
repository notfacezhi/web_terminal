/* ============================================
   REDBOOK MONITOR / SENTIMENT ANALYSIS SYSTEM
   ============================================ */

(function() {
    'use strict';

    let currentData = null;
    let currentNoteIndex = 0;
    let currentKeyword = '';
    let currentCommentPage = 0;
    const COMMENTS_PER_PAGE = 4;

    const elements = {
        keywordInput: document.getElementById('keywordInput'),
        searchBtn: document.getElementById('searchBtn'),
        noteCard: document.getElementById('noteCard'),
        commentsContainer: document.getElementById('commentsContainer'),
        prevNote: document.getElementById('prevNote'),
        nextNote: document.getElementById('nextNote'),
        totalNotes: document.getElementById('totalNotes'),
        totalComments: document.getElementById('totalComments'),
        crawlTime: document.getElementById('crawlTime'),
        currentKeyword: document.getElementById('currentKeyword'),
        noteIndex: document.getElementById('noteIndex'),
        commentCount: document.getElementById('commentCount'),
        statusMarquee: document.getElementById('statusMarquee'),
        statusMarqueeContent: document.getElementById('statusMarqueeContent')
    };

    function init() {
        console.log('Redbook Monitor initialized');
        setupEventListeners();
        updateCrawlTime();
        setInterval(updateCrawlTime, 1000);
    }

    function setupEventListeners() {
        elements.searchBtn.addEventListener('click', handleSearch);
        elements.keywordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
        elements.keywordInput.addEventListener('focus', handleInputFocus);
        elements.keywordInput.addEventListener('blur', handleInputBlur);
        elements.prevNote.addEventListener('click', () => navigateNote(-1));
        elements.nextNote.addEventListener('click', () => navigateNote(1));
    }

    function handleInputFocus(e) {
        e.target.style.boxShadow = '0 0 0 2px var(--theme-primary), 0 0 10px rgba(0, 255, 0, 0.2)';
    }

    function handleInputBlur(e) {
        e.target.style.boxShadow = '';
    }

    function handleSearch() {
        const keyword = elements.keywordInput.value.trim();
        if (!keyword) {
            showMarquee('ERROR: KEYWORD_REQUIRED');
            return;
        }

        showMarquee(`CRAWLING: ${keyword}...`);
        
        setTimeout(() => {
            const data = getNotesData(keyword);
            if (data.notes.length === 0) {
                showMarquee(`ERROR: NO_DATA_FOUND_FOR_${keyword}`);
                showNoDataMessage();
                return;
            }

            currentData = data;
            currentKeyword = keyword;
            currentNoteIndex = 0;

            updateStats();
            displayNote(0);
            showMarquee(`SUCCESS: LOADED_${data.notes.length}_NOTES`);
            
            setTimeout(() => {
                elements.statusMarquee.style.display = 'none';
            }, 3000);
        }, 1000);
    }

    function showNoDataMessage() {
        elements.noteCard.innerHTML = `
            <div class="note-loading">
                <div class="terminal-line">C:\\REDBOOK\\MONITOR\\> ERROR_404</div>
                <p class="loading-text text-glow">[ NO DATA FOUND ]</p>
                <p class="loading-hint">TRY KEYWORDS: 美妆, 穿搭, 美食</p>
            </div>
        `;
        elements.commentsContainer.innerHTML = `
            <div class="comments-loading">
                <div class="terminal-line">C:\\REDBOOK\\COMMENTS\\> NO_DATA</div>
                <p class="loading-text">[ NO COMMENTS ]</p>
            </div>
        `;
    }

    function showMarquee(message) {
        elements.statusMarqueeContent.innerHTML = `<span>${message}</span>`;
        elements.statusMarquee.style.display = 'block';
    }

    function updateStats() {
        if (!currentData) return;

        elements.totalNotes.textContent = `NOTES: ${currentData.notes.length}`;
        elements.totalComments.textContent = `COMMENTS: ${currentData.totalComments}`;
        elements.currentKeyword.textContent = `CURRENT_KEYWORD: ${currentKeyword.toUpperCase()}`;
    }

    function updateCrawlTime() {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        elements.crawlTime.textContent = `TIME: ${timeStr}`;
    }

    function displayNote(index) {
        if (!currentData || !currentData.notes[index]) return;

        const note = currentData.notes[index];
        currentNoteIndex = index;

        elements.noteCard.innerHTML = `
            <div class="note-content">
                <div class="note-meta">
                    <h2 class="note-title">${note.title}</h2>
                    <div class="note-author">AUTHOR: ${note.author}</div>
                    <div class="note-stats">
                        <span>❤ LIKES: ${note.likes.toLocaleString()}</span>
                        <span>⭐ COLLECTS: ${note.collects.toLocaleString()}</span>
                        <span>💬 COMMENTS: ${note.commentCount.toLocaleString()}</span>
                    </div>
                </div>
                <div class="note-body">
                    <div class="note-summary">
                        ${note.summary}
                    </div>
                </div>
                <div class="note-timestamp">
                    PUBLISH_TIME: ${note.publishTime}<br/>
                    CRAWL_TIME: ${note.crawlTime}
                </div>
            </div>
        `;

        elements.noteIndex.textContent = `NOTE_INDEX: ${index + 1}/${currentData.notes.length}`;

        elements.prevNote.disabled = index === 0;
        elements.nextNote.disabled = index === currentData.notes.length - 1;

        displayComments(note.id);
    }

    function displayComments(noteId) {
        if (!currentData || !currentData.comments[noteId]) {
            elements.commentsContainer.innerHTML = `
                <div class="comments-loading">
                    <div class="terminal-line">C:\\REDBOOK\\COMMENTS\\> NO_COMMENTS_CRAWLED</div>
                    <p class="loading-text">[ NO COMMENTS DATA ]</p>
                    <p class="loading-hint">THIS NOTE HAS NOT BEEN CRAWLED FOR COMMENTS YET</p>
                </div>
            `;
            elements.commentCount.textContent = 'COUNT: 0';
            return;
        }

        const comments = currentData.comments[noteId];
        currentCommentPage = 0;
        renderCommentsPage(comments);
    }

    function renderCommentsPage(comments) {
        const totalPages = Math.ceil(comments.length / COMMENTS_PER_PAGE);
        const startIndex = currentCommentPage * COMMENTS_PER_PAGE;
        const endIndex = Math.min(startIndex + COMMENTS_PER_PAGE, comments.length);
        const pageComments = comments.slice(startIndex, endIndex);

        elements.commentCount.textContent = `COUNT: ${comments.length} | PAGE: ${currentCommentPage + 1}/${totalPages}`;

        const commentsHTML = pageComments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-user">USER: ${comment.user}</span>
                    <span class="comment-time">${comment.time}</span>
                </div>
                <div class="comment-content">${comment.content}</div>
                <div class="comment-footer">
                    <span class="comment-likes">❤ ${comment.likes}</span>
                    <span>ID: ${comment.id}</span>
                </div>
            </div>
        `).join('');

        const paginationHTML = totalPages > 1 ? `
            <div class="comment-pagination">
                <button class="nav-btn" id="prevCommentPage" ${currentCommentPage === 0 ? 'disabled' : ''}>
                    <span class="material-symbols-outlined">arrow_upward</span>
                    [ PREV_PAGE ]
                </button>
                <button class="nav-btn" id="nextCommentPage" ${currentCommentPage >= totalPages - 1 ? 'disabled' : ''}>
                    <span class="material-symbols-outlined">arrow_downward</span>
                    [ NEXT_PAGE ]
                </button>
            </div>
        ` : '';

        elements.commentsContainer.innerHTML = `
            <div class="comments-list">${commentsHTML}</div>
            ${paginationHTML}
        `;

        if (totalPages > 1) {
            document.getElementById('prevCommentPage')?.addEventListener('click', () => {
                if (currentCommentPage > 0) {
                    currentCommentPage--;
                    renderCommentsPage(comments);
                }
            });
            document.getElementById('nextCommentPage')?.addEventListener('click', () => {
                if (currentCommentPage < totalPages - 1) {
                    currentCommentPage++;
                    renderCommentsPage(comments);
                }
            });
        }
    }

    function navigateNote(direction) {
        if (!currentData) return;

        const newIndex = currentNoteIndex + direction;
        if (newIndex >= 0 && newIndex < currentData.notes.length) {
            displayNote(newIndex);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
