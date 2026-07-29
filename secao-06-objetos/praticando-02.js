// crie uma lista de contatos onde deve ter o nome da pessoa e o telefone, como encontrar um nome dentro da lista de contatos pesquisando pelo nome?

const contatos = [
    {
        nome: "Matheus",
        telefone: 99999
    },
    {
        nome: "Gabriel",
        telefone: 88888
    },
    {
        nome: "Lorena",
        telefone: 77777
    }
]

const nome = "Matheus";


function buscaContato (nomePessoa, listaContatos){
    if (!nomePessoa) {
        return "O nome da pessoa é obrigatório!";
        
    } 

    const contatoPessoa = listaContatos.find((contato)=>{
    return contato.nome === nomePessoa
})
    if (!contatoPessoa) {
        return "Não existe esse nome na lista!"
    }

    return `O ${nomePessoa} tem o telefone: ${contatoPessoa.telefone}`
}

const buscaNome = buscaContato("asd", contatos)

console.log(buscaNome);
