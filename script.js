document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    const timeSlots = document.querySelectorAll('.time-slot');
    const totalPriceEl = document.getElementById('total-price');
    const bookBtn = document.querySelector('.book-btn');

    let total = 0;
    let selectedServicesObj = {};

    // Update total UI with animation
    function updateTotal() {
        totalPriceEl.textContent = `$${total}`;
        
        // Pop animation when price changes
        totalPriceEl.style.transform = 'scale(1.15)';
        setTimeout(() => {
            totalPriceEl.style.transform = 'scale(1)';
        }, 200);
    }

    // Handle Service Selection
    serviceCards.forEach(card => {
        // Initialize the checkbox icon inside each card
        const checkbox = card.querySelector('.checkbox');
        checkbox.innerHTML = '<i class="ph-bold ph-check"></i>';

        card.addEventListener('click', () => {
            const price = parseInt(card.dataset.price);
            const id = card.dataset.id;
            
            card.classList.toggle('active');
            
            if (card.classList.contains('active')) {
                total += price;
                selectedServicesObj[id] = price;
            } else {
                total -= price;
                delete selectedServicesObj[id];
            }
            updateTotal();
        });
    });

    // Handle Time Slot Selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            // Remove 'selected' class from all time slots
            timeSlots.forEach(s => s.classList.remove('selected'));
            
            // Add 'selected' class to the clicked one
            slot.classList.add('selected');
        });
    });

    // Handle Book Button
    bookBtn.addEventListener('click', () => {
        if (total === 0) {
            alert('Please select at least one service to book an appointment.');
            return;
        }

        const selectedTime = document.querySelector('.time-slot.selected').dataset.time;
        
        bookBtn.innerHTML = '<i class="ph ph-spinner-gap ph-spin"></i> Processing...';
        bookBtn.style.opacity = '0.8';
        bookBtn.style.pointerEvents = 'none';

        // Simulate network request
        setTimeout(() => {
            bookBtn.innerHTML = 'Confirmed!';
            bookBtn.style.background = '#10b981'; // Success green
            bookBtn.style.color = '#fff';
            
            setTimeout(() => {
                alert(`Successfully booked for ${selectedTime}!\nTotal: $${total}`);
                // Reset
                bookBtn.innerHTML = '<span>Book Now</span><i class="ph-bold ph-arrow-right"></i>';
                bookBtn.style.background = 'var(--text-main)';
                bookBtn.style.color = '#000';
                bookBtn.style.opacity = '1';
                bookBtn.style.pointerEvents = 'auto';
            }, 500);
        }, 1500);
    });
    
    // Select the first service by default to show initial state
    if(serviceCards.length > 0) {
        serviceCards[0].click();
    }
});
