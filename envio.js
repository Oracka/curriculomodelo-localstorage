const info = JSON.parse(localStorage.getItem("FormDef"));

        if (info) {
            document.getElementById("rNome").textContent = info.nome;
            document.getElementById("rEndereco").textContent = info.endereco;
            document.getElementById("rTelefone").textContent = info.telefone;
            document.getElementById("rCpf").textContent = info.cpf;
            document.getElementById("rIdade").textContent = info.idade;
            document.getElementById("rRg").textContent = info.rg;

            
            document.getElementById("modal").classList.add("show");
        }

