window.addEventListener("DOMContentLoaded", ()=>{
    document.body.animate(
        [
            {opacity: 0},
            {opacity: 1}
        ],
        {
            duration: 300,
            easing: "ease",
            fill: "forwards"
        }
    );
});

document.querySelectorAll("a").forEach((link)=>{
    link.addEventListener("click", (e)=>{
        const destino=link.href
        if(!destino|| destino.includes("#") || link.target === "_blank" || link.hasAttribute("download")) {
            return;
}
e.preventDefault();
const animacaosaida=document.body.animate(
    [
        {opacity: 1},
        {opacity: 0}
    ],
    {
        duration: 400,
        easing: "ease",
        fill: "forwards"
    }
);
animacaosaida.onfinish=()=>{
    window.location.href=destino;
};
    });
});

const temasnome={
    "alunos": "palheta1",
    "integrantes": "palheta2",
    "romerito": "palheta3"
}
function aplicartemanome(usuario){
    const usuarioformatado=usuario.toLowerCase().trim();
    const temaescolhido=temasnome(usuarioformatado);
    if (temaescolhido){
        document.documentElement.setAttribute
        localStorage.setItem("temaAtual", temaEscolhido);
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("temaAtual");
  }
}
}