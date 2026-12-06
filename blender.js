
document.addEventListener('DOMContentLoaded', function () {
	const projects = document.querySelectorAll('.blender-project .media-row');

	function openVideoInNewTab(url) {
		if (!url) return;
		window.open(url, '_blank', 'noopener,noreferrer');
	}

	projects.forEach(row => {
		const imageBlock = row.querySelector('.media-block img')?.closest('.media-block');
		const anchor = imageBlock?.querySelector('a[data-video-url]');
		const videoUrl = anchor?.getAttribute('data-video-url');

		if (imageBlock && videoUrl) {
			row.classList.add('single-media');

			const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

			const btn = document.createElement('button');
			btn.className = 'watch-video-btn';
			btn.type = 'button';
			btn.setAttribute('aria-label', 'Watch Video');
			btn.innerHTML = '<span class="watch-video-btn__icon" aria-hidden="true">▶</span><span class="watch-video-btn__label">Watch Video</span>';

			imageBlock.appendChild(btn);

			btn.addEventListener('click', function (e) {
				e.preventDefault();
				e.stopPropagation();
				openVideoInNewTab(videoUrl);
			});

			const currentTitle = anchor.getAttribute('data-title') || '';
			if (!currentTitle.includes('lb-watch-video')) {
				const captionLink = ` <span class="lb-sep" aria-hidden="true">•</span> <a href="#" class="lb-watch-video" data-video-url="${escapeAttr(videoUrl)}">Watch video</a>`;
				anchor.setAttribute('data-title', (currentTitle ? currentTitle + ' ' : '') + captionLink);
			}
		}
	});

	function closeLightboxIfOpen(next) {
		const lbRoot = document.getElementById('lightbox');
		const isOpen = lbRoot && window.getComputedStyle(lbRoot).display !== 'none';
		if (isOpen) {
			const closeBtn = lbRoot.querySelector('.lb-close');
			if (closeBtn) closeBtn.click();
			return setTimeout(() => next && next(), 200);
		}
		if (window.lightbox && typeof window.lightbox.end === 'function') {
			try { window.lightbox.end(); } catch (_) { }
			return setTimeout(() => next && next(), 150);
		}
		return next && next();
	}

	document.addEventListener('click', (e) => {
		const link = e.target.closest('.lb-watch-video');
		if (link) {
			e.preventDefault();
			e.stopPropagation();
			const url = link.getAttribute('data-video-url');
			closeLightboxIfOpen(() => openVideoInNewTab(url));
		}
	});
});

