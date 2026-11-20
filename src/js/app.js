// หุ้มโค้ดใน DOMContentLoaded เพื่อให้แน่ใจว่าโหลด HTML เสร็จสิ้นก่อน
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // ป้องกันการ Refresh หน้าเว็บ

            // ดึงค่าจากฟอร์ม
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // ปรับ UI เข้าสู่สถานะ Loading
            setLoadingState(true);

            try {
                // TODO: แทนที่ส่วนนี้ด้วย Firebase Authentication ของจริง
                // const userCredential = await signInWithEmailAndPassword(auth, email, password);
                
                // จำลองความหน่วงเวลาของ Network (API Call)
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                console.log('เข้าสู่ระบบสำเร็จสำหรับ:', email);
                // เปลี่ยนหน้าไปยัง Dashboard
                // window.location.href = 'dashboard.html';
                
            } catch (error) {
                console.error('เกิดข้อผิดพลาดในการเข้าสู่ระบบ:', error.message);
                alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง โปรดลองอีกครั้ง');
            } finally {
                // คืนค่า UI กลับสู่สถานะปกติ
                setLoadingState(false);
            }
        });
    }

    // ฟังก์ชันจัดการ UI สถานะโหลด
    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            loader.style.display = 'block';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'block';
            loader.style.display = 'none';
        }
    }
});