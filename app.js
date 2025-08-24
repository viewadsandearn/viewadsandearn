document.addEventListener('DOMContentLoaded', function() {
    // =======================================================
    // আপনার টেলিগ্রাম ইউজার আইডি এখানে যোগ করা হয়েছে
    const ADMIN_TELEGRAM_ID = 7558717650; 
    // =======================================================

    // টেলিগ্রাম ওয়েব অ্যাপ অবজেক্ট অ্যাক্সেস করা
    const tg = window.Telegram.WebApp;

    // অ্যাপকে জানানো যে এটি লোড হয়েছে
    tg.ready();

    // ইউজারের তথ্য পাওয়ার চেষ্টা করা
    const user = tg.initDataUnsafe?.user;

    if (user) {
        const userNameElement = document.getElementById('user-name');
        
        // ইউজারের নাম সেট করা
        if (user.first_name) {
            // যদি last name থাকে, সেটাও যোগ করা হবে
            userNameElement.innerText = `${user.first_name} ${user.last_name || ''}`;
        } else {
            userNameElement.innerText = 'Welcome, User!';
        }

        // চেক করা হচ্ছে যে বর্তমান ইউজার অ্যাডমিন কিনা
        if (user.id === ADMIN_TELEGRAM_ID) {
            console.log("Welcome, Admin! Admin panel is now visible.");
            
            // যদি ইউজার অ্যাডমিন হয়, তাহলে অ্যাডমিন প্যানেল দেখানো হবে
            const adminPanel = document.getElementById('admin-panel');
            if (adminPanel) {
                adminPanel.style.display = 'block';
            }
        }

    } else {
        console.log("User data is not available.");
        document.getElementById('user-name').innerText = "Welcome, Guest!";
    }

    // "Claim" বাটনের জন্য একটি উদাহরণ ফাংশন
    const claimButton = document.querySelector('.claim-button');
    if (claimButton) {
        claimButton.addEventListener('click', () => {
            // ইউজারকে একটি পপ-আপ নোটিফিকেশন দেখানো
            tg.showPopup({
                title: 'Bonus Claimed!',
                message: 'You have successfully claimed your daily bonus of 100 points.',
                buttons: [{type: 'ok', text: 'Great!'}]
            });

            // বাটনটি ডিসএবল করে দেওয়া যাতে বারবার ক্লিক না করা যায়
            claimButton.innerText = 'Claimed';
            claimButton.disabled = true;
            
            // ব্যাকএন্ডে ডেটা পাঠানোর জন্য এই লাইন ব্যবহার করা যেতে পারে
            // tg.sendData("daily_bonus_claimed");
        });
    }
});