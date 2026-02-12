let usuarioLogado = JSON.parse(localStorage.getItem("perfil")) || { nome: "João Silva", email:"joao@email.com" };

const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const anonimo = document.getElementById("anonimo");

nomeInput.value = usuarioLogado.nome;
emailInput.value = usuarioLogado.email;

anonimo.addEventListener("change", () => {
    if(anonimo.checked){
        nomeInput.disabled = true;
        emailInput.disabled = true;
        nomeInput.value = "";
        emailInput.value = "";
    }else{
        nomeInput.disabled = false;
        emailInput.disabled = false;
        nomeInput.value = usuarioLogado.nome;
        emailInput.value = usuarioLogado.email;
    }
});

const map = L.map("map").setView([-16.262, -47.565], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{ maxZoom:19, attribution:"&copy; OpenStreetMap"}).addTo(map);

let marker;
map.on("click", e=>{
    const {lat,lng} = e.latlng;
    if(marker) marker.setLatLng([lat,lng]);
    else marker = L.marker([lat,lng]).addTo(map);
    document.getElementById("lat").value = lat;
    document.getElementById("lng").value = lng;
});

document.getElementById("denunciaForm").addEventListener("submit", e=>{
    e.preventDefault();

    let nome = anonimo.checked ? "Anônimo" : nomeInput.value;
    let email = anonimo.checked ? "" : emailInput.value;
    let tipo = document.getElementById("tipo").value;
    let descricao = document.getElementById("descricao").value;
    let lat = document.getElementById("lat").value;
    let lng = document.getElementById("lng").value;
    let fotoInput = document.getElementById("foto");

    function salvar(fotoData){
        let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];
        denuncias.push({
            usuario: nome,
            email: email,
            tipo,
            descricao,
            lat,
            lng,
            foto: fotoData,
            status: "Em andamento"
        });
        localStorage.setItem("denuncias", JSON.stringify(denuncias));
        alert("Denúncia salva com sucesso!");
        document.getElementById("denunciaForm").reset();
        if(marker) map.removeLayer(marker);
        marker=null;
        anonimo.checked = false;
        nomeInput.disabled=false;
        emailInput.disabled=false;
        nomeInput.value = usuarioLogado.nome;
        emailInput.value = usuarioLogado.email;
    }

    if(fotoInput.files[0]){
        const reader = new FileReader();
        reader.onload = ev => salvar(ev.target.result);
        reader.readAsDataURL(fotoInput.files[0]);
    }else{
        salvar("");
    }
});
