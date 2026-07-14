const prompt=require('prompt-sync')()
let alunos=[aluno1={nome:"Ana",nota:[9,7,8]},aluno2={nome:'arthur',nota:[5,4]}]
function buscarAluno(nome) {
    let nome2=nome.toLowerCase()
    for(let i=0;i<alunos.length;i++){
        if(nome2==alunos[i].nome.toLowerCase()){return alunos[i]}
    }
}
console.log(buscarAluno("ANa"))

function calcularMedia(aluno) {
    if(aluno.nota[0]+aluno.nota[1]+aluno.nota[2]==0){return 0}
    else{return (aluno.nota[0]+aluno.nota[1]+aluno.nota[2])/aluno.nota.length}
}
console.log(calcularMedia(alunos[0]))

function situacao(media) {
    if(media>=6){return 'APROVADO'}else if(media>=4 && media<6){return 'RECUPERAÇÃO'}else{return 'REPROVADO'}
}
console.log(situacao(8))
function cadastrarAluno() {
    let tem=false
    let a=prompt('nome do aluno para cadastrar: ')
    for(let i=0;i<alunos.length;i++){
    if(alunos[i].nome.toLowerCase()==a.toLowerCase()){
        tem=true
    }}
if(tem){return console.log('Este aluno já existe')}
else{alunos.push({nome: a,nota:[]})}return console.log('Novo aluno adicionado') }
cadastrarAluno()

function listarAlunos() {
    if(alunos.length==0){return console.log('Nenhum aluno cadastrado')}
for(let i=0;i<alunos.length;i++){
    console.log(alunos[i].nome)}}
listarAlunos()

function removerAluno() {
    let nome=prompt('Nome do aluno para remover: ')
    for(let i=0;i<alunos.length;i++){
        if(alunos[i].nome.toLowerCase()==nome.toLowerCase()){
            alunos.splice(i,1)
        }}
}
removerAluno()
listarAlunos()

function lancarNotas() {
    let a=prompt('Nome do aluno para lançar as notas: ')
    let n=parseFloat(prompt('Nota: '))
    if(n<0 || n>10){return console.log('Nota inválida')}
    for(let i=0;i<alunos.length;i++){
        if(alunos[i].nome.toLowerCase()==a.toLowerCase()){
           return alunos[i].nota.push(n)
        }}return console.log('aluno inexistente')
}
lancarNotas()
console.log(alunos[1])

function verBoletim() {
    let media
    let nome=prompt('Nome do aluno para ver o boletim: ')
    for(let i=0;i<alunos.length;i++){
        if(alunos[i].nome.toLowerCase()==nome.toLowerCase()){
            media=calcularMedia(alunos[i])
            return console.log(`O Aluno ${alunos[i].nome} tem de nota ${alunos[i].nota}; ${media} de media e sua situação é ${situacao(media)} `)
        }}return console.log('aluno inexistente')
}verBoletim()

function totalDeAlunos() {
    return alunos.length
}

function mediaGeralDaTurma() {
    
}