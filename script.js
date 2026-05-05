const btnTurunan = document.getElementById("btn-turunan");
const btnImplisit = document.getElementById("btn-implisit");
const btnEkstrem = document.getElementById("btn-ekstrem");
const btnImplementasi = document.getElementById("btn-implementasi");

btnTurunan.addEventListener("click", async () =>{
    const fungsi = document.getElementById("turunan").value.trim();
    const variabel = document.getElementById("variabel").value.trim();
    const jumlah = document.getElementById("jumlah").value.trim();
    if(fungsi  === "" || variabel === "" || jumlah === ""){
        alert("Masukkan semua parameter terlebih dahulu!");
        return;
    }
    btnTurunan.disabled = true;
    document.getElementById("turunan-result").textContent = "Loading...";
    const body = {
        fungsi: fungsi,
        variabel: variabel,
        jumlah: parseInt(jumlah)
    };
    const response = await fetch("https://kalkulus-uts-backend.vercel.app/turunan", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    btnTurunan.disabled = false;

    const data = await response.json().catch(() => ({}));
    if(!response.ok){
        alert("Terjadi Kesalahan");
        return;
    }

    document.getElementById("turunan-result").textContent = data.hasil;
});

btnImplisit.addEventListener("click", async () =>{
    const fungsi = document.getElementById("implisit").value.trim();
    const var1 = document.getElementById("var1").value.trim();
    const var2 = document.getElementById("var2").value.trim();
    if(fungsi  === "" || var1 === "" || var2 === ""){
        alert("Masukkan semua parameter terlebih dahulu!");
        return;
    }
    btnImplisit.disabled = true;
    document.getElementById("implisit-result").textContent = "Loading...";
    const body = {
        fungsi: fungsi,
        variabel1: var1,
        variabel2: var2
    };
    const response = await fetch("https://kalkulus-uts-backend.vercel.app/diferensiasi", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    btnImplisit.disabled = false;

    const data = await response.json().catch(() => ({}));
    if(!response.ok){
        alert("Terjadi Kesalahan");
        return;
    }

    document.getElementById("implisit-result").textContent = data.hasil;
});

btnEkstrem.addEventListener("click", async () =>{
    const fungsi = document.getElementById("ekstrem").value.trim();
    const variabel = document.getElementById("var-ekstrem").value.trim();
    if(fungsi  === "" || variabel === ""){
        alert("Masukkan semua parameter terlebih dahulu!");
        return;
    }
    btnEkstrem.disabled = true;
    document.getElementById("ekstrem-result").textContent = "Loading...";
    const body = {
        fungsi: fungsi,
        variabel: variabel
    };
    const response = await fetch("https://kalkulus-uts-backend.vercel.app/nilai_ekstream", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    btnEkstrem.disabled = false;

    const data = await response.json().catch(() => ({}));
    if(!response.ok){
        alert("Terjadi Kesalahan");
        return;
    }

    document.getElementById("ekstrem-result").textContent = data.hasil;
});

btnImplementasi.addEventListener("click", async () =>{
    const fungsi = document.getElementById("implementasi").value.trim();
    const variabel = document.getElementById("var-implementasi").value.trim();
    if(fungsi  === "" || variabel === ""){
        alert("Masukkan semua parameter terlebih dahulu!");
        return;
    }
    btnImplementasi.disabled = true;
    document.getElementById("implementasi-result").textContent = "Loading...";
    const body = {
        fungsi: fungsi,
        variabel: variabel
    };
    const response = await fetch("https://kalkulus-uts-backend.vercel.app/implementasi", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    btnImplementasi.disabled = false;

    const data = await response.json().catch(() => ({}));
    if(!response.ok){
        alert("Terjadi Kesalahan");
        return;
    }

    document.getElementById("implementasi-result").textContent = data.hasil;
});
