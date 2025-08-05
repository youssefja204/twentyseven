<scrpit>
       // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor = {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            })
        });

          // Enhanced menu item interactions with sound effects simulation
        document.querySelectorAll('.menu-item').forEach((item, index) = {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 25px 50px rgba(210, 105, 30, 0.3)';
                
                // Add a subtle pulse effect
                this.style.animation = 'pulse 0.6s ease-in-out';
            })}

            item.addEventListener('click', function() {
                // Create ripple effect
              ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = '50%';
                ripple.style.top = '50%';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.marginLeft = '-10px';
                ripple.style.marginTop = '-10px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() = {
                    ripple.remove()
                }, 600);

                // Show item details
                showItemDetails(this.querySelector('h3').textContent);
            );
        );

</scrpit>