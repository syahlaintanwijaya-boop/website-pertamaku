// Handle form submit
function handleSubmit(event) {
    event.preventDefault();
        document.getElementById('success-msg').classList.remove('hidden');
            event.target.reset();

                // Sembunyikan pesan sukses setelah 3 detik
                    setTimeout(() => {
                            document.getElementById('success-msg').classList.add('hidden');
                                }, 3000);
                                }

                                // Scroll smooth untuk navbar
                                document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                                    anchor.addEventListener('click', function (e) {
                                            e.preventDefault();
                                                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                                                                behavior: 'smooth'
                                                                        });
                                                                            });
                                                                            });

                                                                            console.log('🚀 Website berhasil dimuat!');