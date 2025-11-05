// Responsive Image Gallery - Day 32
class ImageGallery {
    constructor() {
        this.images = [
            {
                src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
                title: 'Mountain Landscape',
                alt: 'Beautiful mountain landscape'
            },
            {
                src: 'https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?w=800&q=80',
                title: 'Ocean View',
                alt: 'Calm ocean view'
            },
            {
                src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
                title: 'City Skyline',
                alt: 'Modern city skyline'
            },
            {
                src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80',
                title: 'Forest Path',
                alt: 'Peaceful forest path'
            },
            {
                src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80',
                title: 'Desert Dunes',
                alt: 'Golden desert dunes'
            },
            
            {
                src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
                title: 'Flower Field',
                alt: 'Colorful flower field'
            },
           
            {
                src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
                title: 'Urban Architecture',
                alt: 'Modern urban architecture'
            },
            {
                src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80',
                title: 'Lakeside View',
                alt: 'Serene lakeside view'
            },
            {
                src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
                title: 'Mountain Peak',
                alt: 'Snow-capped mountain peak'
            },
            {
                src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
                title: 'Nature Scene',
                alt: 'Beautiful nature scene'
            }
        ];
        
        this.currentIndex = 0;
        this.gallery = document.getElementById('gallery');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightbox-image');
        this.imageCounter = document.getElementById('image-counter');
        this.imageTitle = document.getElementById('image-title');
        this.closeBtn = document.getElementById('close');
        this.prevBtn = document.getElementById('prev');
        this.nextBtn = document.getElementById('next');
        
        this.init();
    }
    
    init() {
        this.renderGallery();
        this.bindEvents();
    }
    
    renderGallery() {
        this.gallery.innerHTML = '';
        
        this.images.forEach((image, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.setAttribute('data-index', index);
            
            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            img.loading = 'lazy';
            
            item.appendChild(img);
            this.gallery.appendChild(item);
        });
    }
    
    bindEvents() {
        // Gallery item clicks
        this.gallery.addEventListener('click', (e) => {
            const item = e.target.closest('.gallery-item');
            if (item) {
                this.currentIndex = parseInt(item.getAttribute('data-index'));
                this.openLightbox();
            }
        });
        
        // Close lightbox
        this.closeBtn.addEventListener('click', () => this.closeLightbox());
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
        
        // Navigation
        this.prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showPrevious();
        });
        
        this.nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showNext();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                this.closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                this.showPrevious();
            } else if (e.key === 'ArrowRight') {
                this.showNext();
            }
        });
    }
    
    openLightbox() {
        this.updateLightboxImage();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    showPrevious() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateLightboxImage();
    }
    
    showNext() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateLightboxImage();
    }
    
    updateLightboxImage() {
        const image = this.images[this.currentIndex];
        this.lightboxImage.src = image.src;
        this.lightboxImage.alt = image.alt;
        this.imageCounter.textContent = `${this.currentIndex + 1} / ${this.images.length}`;
        this.imageTitle.textContent = image.title;
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});

