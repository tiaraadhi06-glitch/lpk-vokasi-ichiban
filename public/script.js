   // Mobile toggle
    const toggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobile-menu');
    toggle.addEventListener('click', ()=>{
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.style.display = open ? 'none' : 'block';
    });

    // Simple front-end form handler (demo only)
    function submitForm(e){
      e.preventDefault();
      const f = e.target;
      const data = {
        nama: f.nama.value.trim(),
        telp: f.telp.value.trim(),
        email: f.email.value.trim(),
        program: f.program.value,
        pesan: f.pesan.value.trim()
      };

      // Basic validation
      if(!data.nama || !data.telp || !data.email || !data.program){
        showMsg('Mohon lengkapi semua field yang wajib.');
        return false;
      }

      // Simulasi kirim — ganti dengan fetch() ke endpoint backend Anda
      showMsg('Terima kasih! Pendaftaran Anda telah diterima. Kami akan menghubungi dalam 1-2 hari kerja.');
      f.reset();
      return false;
    }

    function showMsg(txt){
      const el = document.getElementById('formMsg');
      el.style.display = 'block';
      el.textContent = txt;
    }