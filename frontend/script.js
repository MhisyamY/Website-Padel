// Data Venues
const venuesData = [
    {
        id: 1,
        name: "Padel Pro Kemang",
        image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=600&fit=crop",
        hours: "06:00 - 00:00 WIB",
        address: "Jl. Kemang II No.35 Jakarta Selatan",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1266.5039887835746!2d106.8133683!3d-6.2564451!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1aa7569f997%3A0x99a40f23b2fe3a69!2sPadel%20Pro%20Kemang!5e1!3m2!1sid!2sid!4v1770098447092!5m2!1sid!2sid",
        courtPrice: "Rp 450.000",
        equipment: [
            { name: "Raket Padel", price: "Rp 50.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 25.000" },
            { name: "Sepatu (opsional)", price: "Rp 30.000/jam" }
        ],
        contact: "+62 812-3456-7890",
        contactPerson: "Budi Santoso"
    },
    {
        id: 2,
        name: "Ràcquet Padel Club",
        image: "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=800&h=600&fit=crop",
        hours: "06:00 - 22:00 WIB",
        address: "Jl. M.P.R. III Dalam No.4, RT.4/RW.13 Jakarta Selatan",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d162112.64665845357!2d106.73119047547684!3d-6.256006342257735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1c744bab74f%3A0xea7984f0664aea1a!2sR%C3%A0cquet%20Padel%20Club%20Cilandak!5e1!3m2!1sid!2sid!4v1770446864905!5m2!1sid!2sid",
        courtPrice: "Rp 350.000",
        equipment: [
            { name: "Raket Padel Premium", price: "Rp 75.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Wristband", price: "Rp 15.000" }
        ],
        contact: "+62 821-9876-5432",
        contactPerson: "Andi Wijaya"
    },
    {
        id: 3,
        name: "Basic Padel Reserve",
        image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=600&fit=crop",
        hours: "06:00 - 21:00 WIB",
        address: "Jl. Sinabung No.5, RT.6/RW.5 Jakarta Selatan",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20265.03277080999!2d106.78289657477252!3d-6.231405457990424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f100754f6feb%3A0x7c91cb224bb1b9b1!2sBasic%20Padel%20Reserve!5e1!3m2!1sid!2sid!4v1770168764363!5m2!1sid!2sid",
        courtPrice: "Rp 600.000",
        equipment: [
            { name: "Raket Padel", price: "Rp 45.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 25.000" },
            { name: "Tas Raket", price: "Rp 20.000/jam" }
        ],
        contact: "+62 813-2468-1357",
        contactPerson: "Siti Nurhaliza"
    },
    {
        id: 4,
        name: "PADEL 5IVE",
        image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=600&fit=crop",
        hours: "06:00 - 23:00 WIB",
        address: "Gedung Eks. Goro, BeLoft BULOG Business District, Jl. Kirana Avenue, Kec. Klp. Gading, Jakarta",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d162112.95285248992!2d106.80246972142817!3d-6.255019082702429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d4e591c935%3A0x6af6b0c8242040f8!2sPADEL%205IVE!5e1!3m2!1sid!2sid!4v1770169151519!5m2!1sid!2sid",
        courtPrice: "Rp 450.000",
        equipment: [
            { name: "Raket Padel Pro", price: "Rp 100.000/jam" },
            { name: "Bola Padel Premium (set)", price: "Rp 40.000" },
            { name: "Handuk & Air Mineral", price: "Gratis" }
        ],
        contact: "+62 815-7531-9864",
        contactPerson: "Rudi Hartono"
    },
    {
        id: 5,
        name: "House Of Padel",
        image: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=600&fit=crop",
        hours: "06:00 - 23:00 WIB",
        address: "Agora Mall, Jl. M.H. Thamrin No.10 Lantai 26 Jakarta Pusat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20266.278465587962!2d106.81099832184938!3d-6.199066168717605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5bbeef668c5%3A0x81ebb716d54c31f7!2sHouse%20of%20Padel!5e1!3m2!1sid!2sid!4v1770169309288!5m2!1sid!2sid",
        courtPrice: "Rp 500.000/jam",
        equipment: [
            { name: "Raket Padel", price: "Rp 55.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 25.000" },
            { name: "Locker", price: "Rp 10.000" }
        ],
        contact: "+62 817-4682-3579",
        contactPerson: "Maya Kusuma"
    },
    {
        id: 6,
        name: "Vlocity Arena",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 23:00 WIB",
        address: "Jl. Daan Mogot No.111 , RT.10/RW.2, Wijaya Kusuma Kota Jakarta Barat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20267.64280003721!2d106.76642282184334!3d-6.163452967841234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6956ff42524f21bd%3A0xacb651b49194e2c7!2sVlocity%20Arena!5e1!3m2!1sid!2sid!4v1770169556591!5m2!1sid!2sid",
        courtPrice: "Rp 78.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
        {
        id: 7,
        name: "Win's Arena",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 22:00 WIB",
        address: "Jl. Prof. DR. Satrio, RT.11/RW.4 Jakarta Selatan",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5066.301291945598!2d106.82225359044122!3d-6.226939861011891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f392bd7aa323%3A0xc68ac8c0f8c39363!2sWin&#39;s%20Arena%20-%20Kuningan%20(Padel%20%26%20Tennis)!5e1!3m2!1sid!2sid!4v1770179028601!5m2!1sid!2sid",
        courtPrice: "Rp 225.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
     {
        id: 8,
        name: "Tangkas Padel",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 00:00 WIB",
        address: "Jl. Perumahan Green Ville No.56, Jakarta Barat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20267.45603593473!2d106.76665572184422!3d-6.168340167960999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f700207d2e91%3A0x4e8fbf0b6ee5ee25!2sTangkas%20Padel!5e1!3m2!1sid!2sid!4v1770445109206!5m2!1sid!2sid",
        courtPrice: "Rp 400.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
     {
        id: 9,
        name: "Courtyard Padel Club",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 22:00 WIB",
        address: "Jl. Prisma Raya No.1, RT.1/RW.7, Jakarta Barat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20266.4935039075!2d106.75032392184848!3d-6.1934665685792485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f70066dda0a1%3A0xc1c67fe8df6247b2!2sCourtyard%20Padel%20Club!5e1!3m2!1sid!2sid!4v1770445219533!5m2!1sid!2sid",
        courtPrice: "Rp 400.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
     {
        id: 10,
        name: "Coco Padel Court Jakarta",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 22:00 WIB",
        address: "Jl. Srengseng Raya No. 132, Jakarta Barat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5066.429873304961!2d106.75948459999995!3d-6.213598299999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f7001ce03193%3A0xe0174ddf3c273000!2sCoco%20Padel%20Court%20Jakarta!5e1!3m2!1sid!2sid!4v1770445359023!5m2!1sid!2sid",
        courtPrice: "Rp 380.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
     {
        id: 11,
        name: "Get Padel Jakarta",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 22:00 WIB",
        address: "Jl. Janur Raya, RT.8/RW.7, Jakarta Timur",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20264.589171890475!2d106.9193019218568!3d-6.242881369807326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698d0b4bce5745%3A0x82ecd0233e85821a!2sGet%20Padel%20Jakarta!5e1!3m2!1sid!2sid!4v1770445515444!5m2!1sid!2sid",
        courtPrice: "Rp 350.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
     {
        id: 12,
        name: "Social Padel House Menteng",
        image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&h=600&fit=crop",
        hours: "06:00 - 00:00 WIB",
        address: "Jl. K.H. Wahid Hasyim No.148-150, Jakarta Pusat",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d81059.81543814675!2d106.77302939644505!3d-6.2334484327872755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5a5f2d9a8e3%3A0xb07979858c641824!2sSocial%20Padel%20House%20Menteng!5e1!3m2!1sid!2sid!4v1770445777043!5m2!1sid!2sid",
        courtPrice: "Rp 180.000/jam",
        equipment: [
            { name: "Raket Padel Advanced", price: "Rp 70.000/jam" },
            { name: "Bola Padel (set)", price: "Rp 30.000" },
            { name: "Coaching 1 Jam", price: "Rp 150.000" }
        ],
        contact: "+62 819-3691-2580",
        contactPerson: "Dedi Pratama"
    },
];

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Render Venue Cards
function renderVenues() {
    const venuesGrid = document.getElementById('venuesGrid');
    
    // Hanya tampilkan 6 lapangan pertama di home page
    const venuesToDisplay = venuesData.slice(0, 6);
    
    venuesToDisplay.forEach(venue => {
        const venueCard = document.createElement('div');
        venueCard.className = 'venue-card';
        venueCard.innerHTML = `
            <img src="${venue.image}" alt="${venue.name}" class="venue-image">
            <div class="venue-content">
                <h3 class="venue-name">${venue.name}</h3>
                <div class="venue-info">
                    <div class="info-item">
                        <i class="fas fa-clock"></i>
                        <span>${venue.hours}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${venue.address}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-phone"></i>
                        <span>${venue.contact}</span>
                    </div>
                </div>
                <div class="venue-price">
                    <div class="price-label">Harga Lapangan</div>
                    <div class="price-amount">${venue.courtPrice}</div>
                </div>
                <button class="btn btn-book" onclick="openModal(${venue.id})">
                    Lihat Detail & Booking
                </button>
            </div>
        `;
        venuesGrid.appendChild(venueCard);
    });
}

// Modal Functions
const modal = document.getElementById('venueModal');
const closeBtn = document.querySelector('.close');

function openModal(venueId) {
    const venue = venuesData.find(v => v.id === venueId);
    const modalBody = document.getElementById('modalBody');
    
    // Calculate payment fees
    const courtPriceNumber = parseInt(venue.courtPrice.replace(/[^\d]/g, ''));
    const onlineFee = courtPriceNumber * 0.03;
    const offlineFee = courtPriceNumber * 0.02;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${venue.image}" alt="${venue.name}" class="modal-image">
        </div>
        <div class="modal-body">
            <h2 class="modal-title">${venue.name}</h2>
            
            <div class="modal-info">
                <div class="modal-info-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>Jam Operasional</strong>
                        <p>${venue.hours}</p>
                    </div>
                </div>
                
                <div class="modal-info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <strong>Alamat</strong>
                        <p>${venue.address}</p>
                    </div>
                </div>
                
                <div class="modal-info-item">
                    <i class="fas fa-money-bill-wave"></i>
                    <div>
                        <strong>Biaya Sewa Lapangan</strong>
                        <p>${venue.courtPrice}</p>
                    </div>
                </div>
                
                <div class="modal-info-item">
                    <i class="fas fa-phone"></i>
                    <div>
                        <strong>Kontak</strong>
                        <p>${venue.contact} (${venue.contactPerson})</p>
                    </div>
                </div>
            </div>
            
            <iframe 
                src="${venue.mapUrl}" 
                class="modal-map" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy">
            </iframe>
            
            <div class="equipment-list">
                <h4><i class="fas fa-shopping-bag"></i> Peralatan Tersedia</h4>
                ${venue.equipment.map(item => `
                    <div class="equipment-item">
                        <span>${item.name}</span>
                        <strong>${item.price}</strong>
                    </div>
                `).join('')}
            </div>
            
            <div class="equipment-list" style="margin-top: 1.5rem;">
                <h4><i class="fas fa-calculator"></i> Estimasi Biaya Total</h4>
                <div class="equipment-item">
                    <span>Biaya Lapangan (1 jam)</span>
                    <strong>${venue.courtPrice}</strong>
                </div>
                <div class="equipment-item" style="border-bottom: 2px solid var(--primary-color); padding-bottom: 1rem;">
                    <span>Pembayaran Online (3%)</span>
                    <strong>+ Rp ${onlineFee.toLocaleString('id-ID')}</strong>
                </div>
                <div class="equipment-item" style="font-size: 1.1rem; color: var(--primary-color);">
                    <span><strong>Total (Online)</strong></span>
                    <strong>Rp ${(courtPriceNumber + onlineFee).toLocaleString('id-ID')}</strong>
                </div>
                <div class="equipment-item" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px dashed var(--primary-color);">
                    <span>Pembayaran di Tempat (2%)</span>
                    <strong>+ Rp ${offlineFee.toLocaleString('id-ID')}</strong>
                </div>
                <div class="equipment-item" style="font-size: 1.1rem; color: var(--accent-color);">
                    <span><strong>Total (di Tempat)</strong></span>
                    <strong>Rp ${(courtPriceNumber + offlineFee).toLocaleString('id-ID')}</strong>
                </div>
            </div>
            
            <button class="btn btn-primary" style="width: 100%; margin-top: 2rem; padding: 1rem;" onclick="bookNow('${venue.name}')">
                <i class="fas fa-calendar-check"></i> Booking Sekarang
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Booking Function
function bookNow(venueName) {
    alert(`Terima kasih! Anda akan dihubungkan dengan ${venueName} untuk proses booking.\n\nSilakan hubungi nomor kontak yang tersedia atau kirim pesan WhatsApp untuk konfirmasi booking Anda.`);
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 70;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    renderVenues();
    
    // Observe all venue cards and payment cards
    setTimeout(() => {
        document.querySelectorAll('.venue-card, .payment-card, .contact-item').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }, 100);
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Prevent body scroll when modal is open
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.animation = 'fadeIn 0.5s ease';
        });
    });
});

console.log('Padel Go System Loaded Successfully! 🎾');
