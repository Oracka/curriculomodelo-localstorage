const dark = document.getElementById("check");

function darkmode() {
    if(dark.checked){
        document.body.classList.add("dark");
        localStorage.setItem("modo", "true");
    } else {
        document.body.classList.remove("dark");
        localStorage.setItem("modo", "false");
    }
}
dark.addEventListener("change", darkmode);
// usando por aqui pra salvar, usei o save de objeto no formulario
document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("modo") === "true") {
        document.body.classList.add("dark");
        dark.checked = true;
    }
    });


function RG(){
    // rg ##.###.###-#

    let rg = document.getElementById("rg").value;

    if (rg[2] != ".") {
        if (rg[2] != undefined) {
            document.getElementById("rg").value = rg.slice(0,2) + "." + rg[2];
        }
    }

    if (rg[6] != ".") {
        if (rg[6] != undefined) {
            document.getElementById("rg").value = rg.slice(0,6) + "." + rg[6];
        }
    }

    if (rg[10] != "-") {
        if (rg[10] != undefined) {
            document.getElementById("rg").value = rg.slice(0,10) + "-" + rg[10];
        }
    }

    console.log(rg);
}






function CPF(){
let cpf = document.getElementById("cpf").value
// CPF    xxx.xxx.xxx-xx
if (cpf[3] != ".")
    {
        if (cpf[3] != undefined )
        {
         document.getElementById("cpf").value = cpf.slice(0,3) + "." + cpf[3]
        }
        
    }

    if (cpf[7] != ".")
    {
        if (cpf[7] != undefined )
        {
         document.getElementById("cpf").value = cpf.slice(0,7) + "." + cpf[7]
        }
        
    }

    if (cpf[11] != "-")
    {
        if (cpf[11] != undefined )
        {
         document.getElementById("cpf").value = cpf.slice(0,11) + "-" + cpf[11]
        }
        
    }

    

console.log(cpf)
    
}

function TEL(){
let tel = document.getElementById("telefone").value
// TELEFONE (xx)xxxxx-xxxx
if (tel[0] != "(")
    {
        if (tel[0] != undefined )
        {
         document.getElementById("telefone").value = tel.slice(0,0) + "(" + tel[0]
        }
        
    }

    if (tel[3] != ")")
    {
        if (tel[3] != undefined )
        {
         document.getElementById("telefone").value = tel.slice(0,3) + ")" + tel[3]
        }
        
    }

    if (tel[9] != "-")
    {
        if (tel[9] != undefined )
        {
         document.getElementById("telefone").value = tel.slice(0,9) + "-" + tel[9]
        }
        
    }

    
}
// copiar e colar so 


document.getElementById("cpf").addEventListener("input", () => {
    localStorage.setItem("cpf", document.getElementById("cpf").value);
});

document.getElementById("telefone").addEventListener("input", () => {
    localStorage.setItem("telefone", document.getElementById("telefone").value);
});
document.getElementById("rg").addEventListener("input", () => {
    localStorage.setItem("rg", document.getElementById("rg").value);
});

function salvar(event){
    event.preventDefault();

    const info = {
        nome: document.getElementById("nome").value,
        endereco: document.getElementById("endereco").value,
        telefone: document.getElementById("telefone").value,
        cpf: document.getElementById("cpf").value,
        idade: document.getElementById("idade").value,
        rg: document.getElementById("rg").value
    };

    console.log(info);

    localStorage.setItem('FormDef', JSON.stringify(info));

    window.location.href = "Enviado.html"
} 



