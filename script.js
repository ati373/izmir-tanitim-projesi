document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DİNAMİK KARŞILAMA MESAJI ---
    const greetingBanner = document.getElementById('greetingBanner');
    const userGreeting = document.getElementById('userGreeting');
    const userGreetingIcon = document.getElementById('userGreetingIcon');

    if (greetingBanner && userGreeting && userGreetingIcon) {
        const hour = new Date().getHours();
        let message = "";
        let iconClass = "";
        let bgColor = "";

        if (hour >= 5 && hour < 10) {
            message = "Günaydın! İzmir'de sabahın keyfini çıkarın.";
            iconClass = "fa-mountain-sun";
            bgColor = "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"; // Sabah pembeliği
        } else if (hour >= 10 && hour < 18) {
            message = "İyi Günler! İzmir'in güneşli sokaklarını keşfedin.";
            iconClass = "fa-sun";
            bgColor = "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"; // Parlak güneş
        } else {
            message = "İyi Geceler! Kordon'da ay ışığı bir başkadır.";
            iconClass = "fa-moon";
            bgColor = "linear-gradient(135deg, #0f172a 0%, #334155 100%)"; // Gece derinliği
        }

        userGreeting.textContent = message;
        userGreetingIcon.className = `fa-solid ${iconClass}`;
        userGreetingIcon.parentElement.style.background = bgColor;

        greetingBanner.style.display = 'block';

        // 5 saniye sonra modern animasyonla gizle
        setTimeout(() => {
            greetingBanner.classList.add('fade-out');
            setTimeout(() => {
                greetingBanner.style.display = 'none';
            }, 1000);
        }, 5000);
    }

    // --- 2. GECE/GÜNDÜZ MODU ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const logoImg = document.querySelector('.navbar-logo-img');

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const icon = darkModeToggle.querySelector('i');

            const isDarkMode = body.classList.contains('dark-mode');

            if (icon) {
                if (isDarkMode) {
                    icon.className = 'fa-solid fa-sun'; // Gündüze dönmek için güneş
                } else {
                    icon.className = 'fa-solid fa-moon';
                }
            }

            // Logo değişim mantığı
            if (logoImg) {
                logoImg.src = isDarkMode ? 'gecemod-logo.png' : 'kule-logo1.png';
            }

            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        });

        if (localStorage.getItem('theme') === 'dark') {
            body.classList.add('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-sun';

            // Başlangıçta dark mode ise logoyu güncelle
            if (logoImg) {
                logoImg.src = 'gecemod-logo.png';
            }
        }
    }

    // --- 3. FORM VALİDASYONU ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('nameInput');
            const emailInput = document.getElementById('emailInput');
            const messageInput = document.getElementById('messageInput');

            let isValid = true;

            if (nameInput.value.trim() === "") {
                nameInput.classList.add('is-invalid');
                isValid = false;
            } else {
                nameInput.classList.remove('is-invalid');
                nameInput.classList.add('is-valid');
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('is-invalid');
                emailInput.classList.add('is-valid');
            }

            if (messageInput.value.trim() === "") {
                messageInput.classList.add('is-invalid');
                isValid = false;
            } else {
                messageInput.classList.remove('is-invalid');
                messageInput.classList.add('is-valid');
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i> Mesajınız İletildi!';
                    submitBtn.classList.replace('btn-custom', 'btn-success');
                    submitBtn.setAttribute('disabled', 'true');

                    setTimeout(() => {
                        contactForm.reset();
                        nameInput.classList.remove('is-valid');
                        emailInput.classList.remove('is-valid');
                        messageInput.classList.remove('is-valid');
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.replace('btn-success', 'btn-custom');
                        submitBtn.removeAttribute('disabled');
                    }, 3000);
                }
            }
        });
    }

    // --- 4. MODAL DİNAMİK ZOOM ANİMASYONU ---
    document.addEventListener('show.bs.modal', (event) => {
        const button = event.relatedTarget;
        const modal = event.target;
        const dialog = modal.querySelector('.modal-dialog');

        if (button && dialog) {
            const rect = button.getBoundingClientRect();
            // Butonun merkez noktasını hesapla
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;

            // Transform origin'i butonun olduğu yere sabitle
            dialog.style.transformOrigin = `${x}px ${y}px`;
        }
    });


    // --- 5. HAFTA 4 GÖREVLERİ (JQUERY KODLARI) ---

    if (typeof jQuery !== 'undefined') {
        $(document).ready(function () {


            $('.filter-btn').on('click', function () {


                $('.filter-btn').removeClass('active');
                $(this).addClass('active');

                // 2. Butonun içindeki data-filter değerini al (örn: 'tarihi', 'antik', 'all')
                const filterValue = $(this).attr('data-filter');


                if (filterValue === 'all') {

                    $('.filter-item').fadeIn(400);
                } else {

                    $('.filter-item').hide();

                    $('.filter-item[data-category="' + filterValue + '"]').fadeIn(400);
                }
            });

            // --- GÖREV 2: YUKARI ÇIK BUTONU VE YUMUŞAK KAYDIRMA ---
            const scrollToTopBtn = $('#scrollToTopBtn');

            // 1. Ekranı kaydırma (scroll) olayını dinle
            $(window).scroll(function () {
                // Eğer sayfanın en üstünden 300 pikselden fazla aşağı inildiyse
                if ($(this).scrollTop() > 300) {
                    // Butona 'show' class'ı ekle (CSS ile görünür ve tıklanabilir olacak)
                    scrollToTopBtn.addClass('show');
                } else {
                    // 300 pikselden daha yukarıdaysak 'show' class'ını sil (gizle)
                    scrollToTopBtn.removeClass('show');
                }
            });

            // 2. Butona Tıklanma Olayı
            scrollToTopBtn.click(function (e) {
                // A etiketinin varsayılan tıklama davranışını (sayfa yenileme) engelle
                e.preventDefault();

                // Sayfayı animasyonla (600 milisaniyede) en üst (scrollTop: 0) noktasına kaydır
                $('html, body').animate({ scrollTop: 0 }, 300);
                return false;
            });

            // 3. NAVİGASYON LİNKLERİ İÇİN YUMUŞAK KAYDIRMA (SMOOTH SCROLL)
            // Navbar'daki sadece sayfa içi linklere (href özelliği '#' ile başlayanlara) tıklandığında çalışır
            $('a.nav-link').on('click', function (e) {
                // Eğer tıklandığında gidilecek bir "hash" değeri varsa (örn: #hakkinda, #rehber)
                if (this.hash !== "") {
                    // Varsayılan küt diye aşağı inme davranışını iptal et
                    e.preventDefault();

                    const hash = this.hash; // Gidilecek bölümün ID'sini al

                    // Sayfayı o bölümün en üstüne (offset().top) kaydır
                    // "- 80" yapmamızın sebebi: Üstteki menü (navbar) sabit olduğu için yazının üstünü kapatmasın diye 80px boşluk bırakıyoruz
                    $('html, body').animate({
                        scrollTop: $(hash).offset().top - 80
                    }, 200); // 600 milisaniyede pürüzsüz kaydır
                }
            });

        });
    }

});
