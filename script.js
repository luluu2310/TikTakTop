document.querySelector("#kursusForm").addEventListener("submit", async(e)=>{
    e.preventDefault();

    let data = {
        nama: document.getElementById("nama").value,
        program: document.getElementById("program").value,
        nik: document.getElementById("nik").value,
        alamat: document.getElementById("alamat").value,
        wa: document.getElementById("wa").value
    };

    await fetch("PASTE_URL_WEB_APP_KAMU_DISINI", {
        method: "POST",
        body: JSON.stringify(data)
    });

    alert("Pendaftaran berhasil! ✔");
    document.getElementById("kursusForm").reset();
});
