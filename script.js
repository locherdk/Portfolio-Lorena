const temaBtn=document.getElementById("tema-btn");
temaBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        temaBtn.innerHTML = "☀️";
    } else {
        temaBtn.innerHTML = "🌙";
    }
})

const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome=document.getElementById("nome").value;
    const email=document.getElementById("email").value;
    const mensagem=document.getElementById("mensagem").value;
    if (nome ==="" || email ==="" || mensagem === ""){
        alert("Preencha todos os campos!");
        return;
    }
    if (!email.includes("@") || !email.includes(".")){
        alert("Digite um e-mail válido!");
        return;
    }
    alert("Mensagem enviada com sucesso!");
    formulario.reset();
})