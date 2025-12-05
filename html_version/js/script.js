// ==========================================
// Data
// ==========================================

const servicesData = [
    {
        id: 1,
        title: 'منظومة الطاقة المتجددة',
        description: 'نوفر حلول الطاقة الشمسية المتكاملة من الألواح الشمسية عالية الكفاءة إلى أنظمة البطاريات والانفرترات المتطورة.',
        icon: 'fa-solar-panel',
        image: 'images/IMG-20251205-WA0003.jpg',
        features: [
            'ألواح شمسية عالية الكفاءة',
            'أنظمة تخزين طاقة متقدمة',
            'انفرترات ذكية',
            'تركيب وصيانة شاملة'
        ]
    },
    {
        id: 2,
        title: 'المولدات الكهربائية',
        description: 'مجموعة متنوعة من المولدات الكهربائية بأحجام وقدرات مختلفة لتلبية احتياجاتكم من الطاقة الاحتياطية.',
        icon: 'fa-bolt',
        image: 'images/IMG-20251205-WA0004.jpg',
        features: [
            'مولدات ديزل وبنزين',
            'قدرات من 5 إلى 500 كيلو واط',
            'كفاءة عالية واستهلاك منخفض',
            'ضمان وصيانة دورية'
        ]
    },
    {
        id: 3,
        title: 'المعدات الزراعية',
        description: 'معدات زراعية حديثة وعالية الجودة لتحسين الإنتاجية الزراعية وتسهيل العمليات الزراعية.',
        icon: 'fa-tractor',
        image: 'images/IMG-20251205-WA0005.jpg',
        features: [
            'جرارات زراعية متطورة',
            'أنظمة ري حديثة',
            'معدات حرث وحصاد',
            'قطع غيار أصلية'
        ]
    },
    {
        id: 4,
        title: 'المعدات الصناعية والنفطية',
        description: 'معدات صناعية ونفطية متخصصة لمختلف القطاعات الصناعية مع خدمات الصيانة والدعم الفني.',
        icon: 'fa-industry',
        image: 'images/IMG-20251205-WA0007.jpg',
        features: [
            'مضخات صناعية',
            'معدات نفطية متطورة',
            'أدوات ومعدات ثقيلة',
            'صيانة ودعم فني'
        ]
    },
    {
        id: 5,
        title: 'المبيدات والأسمدة الزراعية',
        description: 'مجموعة واسعة من المبيدات والأسمدة الزراعية المعتمدة دولياً لضمان أفضل النتائج الزراعية.',
        icon: 'fa-leaf',
        image: 'images/IMG-20251205-WA0008.jpg',
        features: [
            'مبيدات آمنة ومعتمدة',
            'أسمدة عضوية وكيميائية',
            'استشارات زراعية',
            'إرشادات الاستخدام الآمن'
        ]
    }
];

const galleryData = [
    {
        id: 1,
        image: 'images/IMG-20251205-WA0002.jpg',
        title: 'منظومة الطاقة الشمسية',
        category: 'طاقة'
    },
    {
        id: 2,
        image: 'images/IMG-20251205-WA0003.jpg',
        title: 'ألواح شمسية',
        category: 'طاقة'
    },
    {
        id: 3,
        image: 'images/IMG-20251205-WA0004.jpg',
        title: 'مولدات كهربائية',
        category: 'مولدات'
    },
    {
        id: 4,
        image: 'images/IMG-20251205-WA0005.jpg',
        title: 'جرارات زراعية',
        category: 'زراعة'
    },
    {
        id: 5,
        image: 'images/IMG-20251205-WA0006.jpg',
        title: 'معدات زراعية',
        category: 'زراعة'
    },
    {
        id: 6,
        image: 'images/IMG-20251205-WA0007.jpg',
        title: 'معدات صناعية',
        category: 'صناعة'
    },
    {
        id: 7,
        image: 'images/IMG-20251205-WA0008.jpg',
        title: 'أسمدة زراعية',
        category: 'زراعة'
    },
    {
        id: 8,
        image: 'images/IMG-20251205-WA0009.jpg',
        title: 'معدات متنوعة',
        category: 'أخرى'
    },
    {
        id: 9,
        image: 'images/IMG-20251205-WA0010.jpg',
        title: 'أنظمة الطاقة',
        category: 'طاقة'
    },
    {
        id: 10,
        image: 'images/IMG-20251205-WA0011.jpg',
        title: 'مولدات احتياطية',
        category: 'مولدات'
    },
    {
        id: 11,
        image: 'images/IMG-20251205-WA0012.jpg',
        title: 'معدات حديثة',
        category: 'أخرى'
    }
];

// ==========================================
// Initialize
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initServices();
    initGallery();
    initMobileMenu();
    initStickyHeader();
    initContactForm();
});

// ==========================================
// Services
// ==========================================

function initServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="service-image">
            <div class="service-content">
                <div class="service-icon">
                    <i class="fas ${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <ul class="service-features">
                    ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// ==========================================
// Gallery
// ==========================================

function initGallery() {
    const galleryFilters = document.getElementById('galleryFilters');
    const galleryGrid = document.getElementById('galleryGrid');
    
    // Get unique categories
    const categories = ['الكل', ...new Set(galleryData.map(item => item.category))];
    
    // Create filter buttons
    categories.forEach((category, index) => {
        const button = document.createElement('button');
        button.className = `filter-btn ${index === 0 ? 'active' : ''}`;
        button.textContent = category;
        button.onclick = () => filterGallery(category, button);
        galleryFilters.appendChild(button);
    });
    
    // Display all items initially
    displayGalleryItems(galleryData);
}

function filterGallery(category, button) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter items
    const filteredData = category === 'الكل' 
        ? galleryData 
        : galleryData.filter(item => item.category === category);
    
    displayGalleryItems(filteredData);
}

function displayGalleryItems(items) {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    items.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay">
                <h4>${item.title}</h4>
                <span>${item.category}</span>
            </div>
        `;
        galleryItem.onclick = () => openLightbox(item);
        galleryGrid.appendChild(galleryItem);
    });
}

// ==========================================
// Lightbox
// ==========================================

function openLightbox(item) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

// Close lightbox on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Close lightbox on outside click
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// ==========================================
// Mobile Menu
// ==========================================

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        
        if (mobileMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });
    
    // Close menu on link click
    const menuLinks = mobileMenu.querySelectorAll('a, button');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
}

// ==========================================
// Smooth Scrolling
// ==========================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// ==========================================
// Sticky Header
// ==========================================

function initStickyHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// ==========================================
// Contact Form
// ==========================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: contactForm.name.value,
            email: contactForm.email.value,
            phone: contactForm.phone.value,
            message: contactForm.message.value
        };
        
        // Show success toast
        showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        console.log('Form Data:', formData);
    });
}

// ==========================================
// Toast Notification
// ==========================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 5000);
}

// ==========================================
// Animations on Scroll
// ==========================================

window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.service-card, .stat-card, .feature-card-why, .gallery-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize element styles for animation
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.service-card, .stat-card, .feature-card-why, .gallery-item');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
});
