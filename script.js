document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initFloatingElements();
    createAdditionalParticles();
    initInteractiveEffects();
    initImageErrorHandling();
    initMusicPlayer();
});

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const btnAbout = document.getElementById('btn-about');
    const btnStory = document.getElementById('btn-story');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.2)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    function scrollToSection(sectionId) {
        const targetSection = document.querySelector(sectionId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId);
        });
    });
    
    if (btnAbout) {
        btnAbout.addEventListener('click', function() {
            scrollToSection('#relationships');
        });
    }
    
    if (btnStory) {
        btnStory.addEventListener('click', function() {
            scrollToSection('#story');
        });
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                if (entry.target.classList.contains('timeline-item')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 200;
                    entry.target.style.transitionDelay = delay + 'ms';
                }
                
                if (entry.target.classList.contains('feature-item')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    entry.target.style.transitionDelay = delay + 'ms';
                }
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.feature-item, .gallery-item, .timeline-item, .section-title');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-crystal, .floating-flower');
    
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = (index * 1.5) + 's';
        
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? '#4ecdc4' : '#ff6b6b'};
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 3000);
}

function createAdditionalParticles() {
    const particlesContainer = document.querySelector('.stars');
    
    for (let i = 0; i < 50; i++) {
        createStarParticle(particlesContainer);
    }
    
    for (let i = 0; i < 30; i++) {
        createPetalParticle();
    }
}

function createStarParticle(container) {
    const star = document.createElement('div');
    star.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: twinkle ${3 + Math.random() * 7}s infinite alternate;
    `;
    
    container.appendChild(star);
}

function createPetalParticle() {
    const petal = document.createElement('div');
    const colors = ['#4A7C59', '#6B8E7B', '#9DC3C1'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    petal.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: ${color};
        border-radius: 50% 0 50% 50%;
        opacity: 0.7;
        top: -30px;
        left: ${Math.random() * 100}%;
        pointer-events: none;
        z-index: -1;
        animation: fall ${8 + Math.random() * 12}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
        transform: rotate(${Math.random() * 360}deg);
    `;
    
    document.body.appendChild(petal);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(0.8); }
        50% { opacity: 1; transform: scale(1.2); }
    }
    
    @keyframes fall {
        0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.7;
        }
        90% {
            opacity: 0.7;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;

document.head.appendChild(style);

document.addEventListener('mousemove', function(e) {
    const cursorEffect = document.createElement('div');
    cursorEffect.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: rgba(74, 124, 89, 0.6);
        border-radius: 50%;
        pointer-events: none;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        z-index: 9999;
        animation: cursorTrail 0.6s linear forwards;
    `;
    
    document.body.appendChild(cursorEffect);
    
    setTimeout(() => {
        document.body.removeChild(cursorEffect);
    }, 600);
});

const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    @keyframes cursorTrail {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(3);
            opacity: 0;
        }
    }
    
    body {
        cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="%234A7C59" opacity="0.7"/></svg>'), auto;
    }
`;

document.head.appendChild(cursorStyle);

window.addEventListener('load', function() {
    const loader = document.createElement('div');
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #4A7C59 0%, #6B8E7B 50%, #9DC3C1 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🌿</div>
            <h2 style="font-family: 'Dancing Script', cursive; margin-bottom: 1rem;">若叶睦</h2>
            <p>正在加载...</p>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(loader);
        }, 500);
    }, 2000);
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (e.key === ' ') {
        e.preventDefault();
        const animations = document.querySelectorAll('*');
        animations.forEach(el => {
            if (el.style.animationPlayState === 'paused') {
                el.style.animationPlayState = 'running';
            } else {
                el.style.animationPlayState = 'paused';
            }
        });
    }
});

function initInteractiveEffects() {
    document.addEventListener('click', function(e) {
        createClickParticle(e.clientX, e.clientY);
    });
    
    initParallaxEffect();
    initMouseFollowEffect();
}

function createClickParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, #4A7C59, #6B8E7B);
        border-radius: 50%;
        pointer-events: none;
        left: ${x}px;
        top: ${y}px;
        z-index: 9999;
        animation: clickParticle 1s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        document.body.removeChild(particle);
    }, 1000);
}

function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.hero-wallpaper, .particle-layer');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.1;
            element.style.transform = `translateY(${rate * speed}px)`;
        });
    });
}

function initMouseFollowEffect() {
    const follower = document.createElement('div');
    follower.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(74, 124, 89, 0.8), transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: transform 0.1s ease;
        mix-blend-mode: screen;
    `;
    
    document.body.appendChild(follower);
    
    document.addEventListener('mousemove', function(e) {
        follower.style.left = e.clientX - 10 + 'px';
        follower.style.top = e.clientY - 10 + 'px';
    });
}

function initImageErrorHandling() {
    const images = document.querySelectorAll('img');
    
    images.forEach((img) => {
        img.addEventListener('error', function() {
            console.warn('图片加载失败，请检查文件是否存在:', this.src);
            this.style.display = 'none';
        });
    });
}

function initMusicPlayer() {
    const audio = document.getElementById('music-player');
    const playBtn = document.getElementById('play-btn');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const progressBar = document.querySelector('.progress-bar');
    const progressFill = document.getElementById('progress-fill');
    const progressThumb = document.getElementById('progress-thumb');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const statusEl = document.getElementById('player-status');
    const messageEl = document.getElementById('player-message');
    const volumeHigh = document.getElementById('volume-high');
    const volumeMuted = document.getElementById('volume-muted');

    if (!audio || !playBtn) {
        console.warn('音乐播放器元素未找到');
        return;
    }

    audio.volume = volumeSlider.value / 100;

    const supportedFormats = ['.mp3', '.wav', '.ogg', '.aac', '.flac'];
    let musicFiles = [];
    let currentTrackIndex = 0;

    function scanMusicFiles() {
        fetch('sound/')
            .then(response => {
                if (!response.ok) {
                    throw new Error('无法访问sound目录');
                }
                return response.text();
            })
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const links = doc.querySelectorAll('a');
                musicFiles = [];
                
                links.forEach(link => {
                    const href = link.getAttribute('href');
                    if (href && href !== '../') {
                        const ext = href.toLowerCase().substring(href.lastIndexOf('.'));
                        if (supportedFormats.includes(ext)) {
                            musicFiles.push('sound/' + href);
                        }
                    }
                });

                if (musicFiles.length > 0) {
                    statusEl.textContent = `找到 ${musicFiles.length} 首音乐`;
                    loadTrack(0);
                } else {
                    statusEl.textContent = '暂无音乐';
                    showMessage('未找到音乐文件，请将音乐放入 sound/ 目录', 'error');
                }
            })
            .catch(error => {
                console.error('扫描音乐文件失败:', error);
                loadMusicFromDirectory();
            });
    }

    function loadMusicFromDirectory() {
        const soundDir = 'sound/';
        const knownExtensions = ['.mp3', '.wav', '.ogg', '.aac', '.flac'];
        
        const testFiles = [
            'zs_2024tttf - 栞(Shiori) - MyGO!!!!!.mp3',
            '高松燈 - 天球(そら)のMúsica（Musica Caelestis） (1).mp3'
        ];

        musicFiles = [];
        
        testFiles.forEach(file => {
            const ext = file.toLowerCase().substring(file.lastIndexOf('.'));
            if (knownExtensions.includes(ext)) {
                musicFiles.push(soundDir + file);
            }
        });

        if (musicFiles.length > 0) {
            statusEl.textContent = `找到 ${musicFiles.length} 首音乐`;
            loadTrack(0);
        } else {
            statusEl.textContent = '暂无音乐';
            showMessage('未找到音乐文件，请将音乐放入 sound/ 目录', 'error');
        }
    }

    function loadTrack(index) {
        if (index >= 0 && index < musicFiles.length) {
            currentTrackIndex = index;
            const filePath = musicFiles[index];
            audio.src = filePath;
            statusEl.textContent = '正在加载...';
            console.log('Loading audio:', filePath);
            audio.load();
            
            const fileName = filePath.substring(filePath.lastIndexOf('/') + 1);
            const playerTitle = document.querySelector('.player-title');
            if (playerTitle) {
                const decodedName = decodeURIComponent(fileName);
                playerTitle.textContent = decodedName.length > 30 ? 
                    decodedName.substring(0, 30) + '...' : 
                    decodedName;
            }
        }
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    function updateProgress() {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = `${progress}%`;
            progressThumb.style.left = `${progress}%`;
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    }

    function showMessage(text, type = 'info') {
        messageEl.textContent = text;
        messageEl.className = `player-message ${type}`;
        setTimeout(() => {
            messageEl.textContent = '';
            messageEl.className = 'player-message';
        }, 3000);
    }

    audio.addEventListener('loadedmetadata', function() {
        durationEl.textContent = formatTime(audio.duration);
        statusEl.textContent = '音乐已加载';
    });

    audio.addEventListener('timeupdate', updateProgress);

    audio.addEventListener('play', function() {
        playBtn.classList.add('playing');
        statusEl.textContent = '正在播放';
    });

    audio.addEventListener('pause', function() {
        playBtn.classList.remove('playing');
        statusEl.textContent = '已暂停';
    });

    audio.addEventListener('ended', function() {
        playBtn.classList.remove('playing');
        statusEl.textContent = '播放结束';
    });

    audio.addEventListener('error', function(e) {
        console.error('音频加载错误:', e);
        statusEl.textContent = '加载失败';
        showMessage('音频加载失败，请检查文件路径', 'error');
    });

    audio.addEventListener('abort', function() {
        statusEl.textContent = '加载被中断';
        showMessage('音频加载被中断', 'error');
    });

    audio.addEventListener('waiting', function() {
        statusEl.textContent = '缓冲中...';
    });

    audio.addEventListener('canplay', function() {
        statusEl.textContent = '可以播放';
    });

    playBtn.addEventListener('click', function() {
        if (audio.src) {
            if (audio.paused) {
                audio.play().catch(function(err) {
                    console.error('播放失败:', err);
                    showMessage('播放失败，请检查音频文件', 'error');
                });
            } else {
                audio.pause();
            }
        } else {
            showMessage('暂无音乐资源，请添加音频文件', 'error');
        }
    });

    volumeBtn.addEventListener('click', function() {
        audio.muted = !audio.muted;
        if (audio.muted) {
            volumeHigh.style.display = 'none';
            volumeMuted.style.display = 'block';
            volumeSlider.value = 0;
        } else {
            volumeHigh.style.display = 'block';
            volumeMuted.style.display = 'none';
            volumeSlider.value = audio.volume * 100;
        }
    });

    volumeSlider.addEventListener('input', function() {
        const volume = this.value / 100;
        audio.volume = volume;
        audio.muted = volume === 0;
        
        if (audio.muted) {
            volumeHigh.style.display = 'none';
            volumeMuted.style.display = 'block';
        } else {
            volumeHigh.style.display = 'block';
            volumeMuted.style.display = 'none';
        }
    });

    progressBar.addEventListener('click', function(e) {
        if (!audio.duration) return;
        
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const progress = clickX / rect.width;
        audio.currentTime = progress * audio.duration;
    });

    let isDragging = false;
    let wasPlaying = false;
    
    progressThumb.addEventListener('mousedown', function(e) {
        isDragging = true;
        wasPlaying = !audio.paused;
        if (wasPlaying) {
            audio.pause();
        }
        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDragging || !audio.duration) return;
        
        const rect = progressBar.getBoundingClientRect();
        let clientX = e.clientX - rect.left;
        clientX = Math.max(0, Math.min(clientX, rect.width));
        const progress = clientX / rect.width;
        
        audio.currentTime = progress * audio.duration;
        updateProgress();
    });

    document.addEventListener('mouseup', function() {
        if (isDragging && wasPlaying) {
            audio.play().catch(function(err) {
                console.error('恢复播放失败:', err);
            });
        }
        isDragging = false;
    });

    progressBar.addEventListener('touchstart', function(e) {
        isDragging = true;
        wasPlaying = !audio.paused;
        if (wasPlaying) {
            audio.pause();
        }
        e.preventDefault();
        const touch = e.touches[0];
        const rect = progressBar.getBoundingClientRect();
        const clickX = touch.clientX - rect.left;
        const progress = clickX / rect.width;
        audio.currentTime = progress * audio.duration;
    });

    document.addEventListener('touchmove', function(e) {
        if (!isDragging || !audio.duration) return;
        
        const touch = e.touches[0];
        const rect = progressBar.getBoundingClientRect();
        let clientX = touch.clientX - rect.left;
        clientX = Math.max(0, Math.min(clientX, rect.width));
        const progress = clientX / rect.width;
        
        audio.currentTime = progress * audio.duration;
        updateProgress();
    });

    document.addEventListener('touchend', function() {
        if (isDragging && wasPlaying) {
            audio.play().catch(function(err) {
                console.error('恢复播放失败:', err);
            });
        }
        isDragging = false;
    });

    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (musicFiles.length > 1) {
                let nextIndex = currentTrackIndex + 1;
                if (nextIndex >= musicFiles.length) {
                    nextIndex = 0;
                }
                audio.pause();
                loadTrack(nextIndex);
                audio.play().catch(function(err) {
                    console.error('播放失败:', err);
                    showMessage('播放失败，请检查音频文件', 'error');
                });
            } else if (musicFiles.length === 1) {
                showMessage('当前只有一首音乐', 'info');
            } else {
                showMessage('暂无音乐文件', 'error');
            }
        });
    }

    window.MusicPlayer = {
        setSource: function(src) {
            audio.src = src;
            statusEl.textContent = '正在加载...';
            audio.load();
        },
        
        play: function() {
            audio.play().catch(function(err) {
                console.error('播放失败:', err);
                showMessage('播放失败', 'error');
            });
        },
        
        pause: function() {
            audio.pause();
        },
        
        toggle: function() {
            if (audio.paused) {
                this.play();
            } else {
                this.pause();
            }
        },
        
        setVolume: function(value) {
            audio.volume = Math.max(0, Math.min(1, value));
            volumeSlider.value = audio.volume * 100;
        },
        
        seek: function(progress) {
            if (audio.duration) {
                audio.currentTime = progress * audio.duration;
            }
        },
        
        getStatus: function() {
            return {
                isPlaying: !audio.paused,
                currentTime: audio.currentTime,
                duration: audio.duration,
                volume: audio.volume,
                isMuted: audio.muted
            };
        }
    };

    scanMusicFiles();
}

function initWallpaperCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const carouselContainer = document.querySelector('.wallpaper-carousel');
    
    let currentSlide = 0;
    let autoPlayInterval;
    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let dragThreshold = 50;
    
    function showSlide(index) {
        const currentActiveSlide = document.querySelector('.carousel-slide.active');
        
        if (currentActiveSlide) {
            currentActiveSlide.classList.add('leaving');
            currentActiveSlide.classList.remove('active');
            
            setTimeout(() => {
                currentActiveSlide.classList.remove('leaving');
            }, 1500);
        }
        
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        slides[index].classList.add('active', 'entering');
        indicators[index].classList.add('active');
        
        setTimeout(() => {
            slides[index].classList.remove('entering');
        }, 1500);
        
        currentSlide = index;
    }
    
    function nextSlide() {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= slides.length) {
            nextIndex = 0;
        }
        showSlide(nextIndex);
    }
    
    function prevSlide() {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) {
            prevIndex = slides.length - 1;
        }
        showSlide(prevIndex);
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
    });
    
    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
    });
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });
    
    carouselContainer.addEventListener('mouseenter', stopAutoPlay);
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
    
    function handleDragStart(e) {
        isDragging = true;
        startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        currentX = startX;
        carouselContainer.style.cursor = 'grabbing';
        stopAutoPlay();
    }
    
    function handleDragMove(e) {
        if (!isDragging) return;
        
        currentX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        
        const dragDistance = currentX - startX;
        const maxDrag = 100;
        const dragPercentage = Math.min(Math.abs(dragDistance) / maxDrag, 1);
        
        if (!document.querySelector('.drag-indicator')) {
            const indicator = document.createElement('div');
            indicator.className = 'drag-indicator';
            indicator.style.cssText = `
                position: absolute;
                top: 50%;
                width: 60px;
                height: 60px;
                background: rgba(74, 124, 89, 0.8);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
                color: white;
                z-index: 100;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            carouselContainer.appendChild(indicator);
        }
        
        const indicator = document.querySelector('.drag-indicator');
        if (dragDistance > 0) {
            indicator.innerHTML = '‹';
            indicator.style.left = '20px';
        } else {
            indicator.innerHTML = '›';
            indicator.style.right = '20px';
        }
        indicator.style.opacity = dragPercentage;
        indicator.style.transform = `translateY(-50%) scale(${0.5 + dragPercentage * 0.5})`;
    }
    
    function handleDragEnd(e) {
        if (!isDragging) return;
        
        isDragging = false;
        carouselContainer.style.cursor = '';
        
        const dragDistance = currentX - startX;
        
        const indicator = document.querySelector('.drag-indicator');
        if (indicator) {
            indicator.style.opacity = '0';
            setTimeout(() => {
                if (indicator.parentNode) {
                    indicator.parentNode.removeChild(indicator);
                }
            }, 300);
        }
        
        if (Math.abs(dragDistance) > dragThreshold) {
            if (dragDistance > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        }
        
        startAutoPlay();
    }
    
    carouselContainer.addEventListener('mousedown', handleDragStart);
    document.addEventListener('mousemove', handleDragMove);
    document.addEventListener('mouseup', handleDragEnd);
    
    carouselContainer.addEventListener('touchstart', handleDragStart);
    document.addEventListener('touchmove', handleDragMove);
    document.addEventListener('touchend', handleDragEnd);
    
    carouselContainer.addEventListener('dragstart', (e) => e.preventDefault());
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        }
    });
    
    startAutoPlay();
}

document.addEventListener('DOMContentLoaded', function() {
    initWallpaperCarousel();
});