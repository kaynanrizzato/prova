

function gerarPokemon() 
{


         const nomePokemon = {
        
                 nomePokemon: document.getElementById('inputNome').value,
        
                 tipo: document.getElementById('inputTipo').value,
        
                 level: Number(document.getElementById('inputlevel').value)

          };

    
        console.log(`pokemon criado: nome: ${nomePokemon}, tipo: ${tipo}, level:${level}`);

}
