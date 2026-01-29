function verificar() {
var data = new Date()
var ano = data.getFullYear()
var fano = document.getElementById('txtano')
var res = document.getElementById('res')
if(fano.value.length == 0 || Number(fano.value) > ano) { // .value: Pega o que está escrito dentro (ex: "1995" ou "").
//.length: É uma propriedade que conta quantos caracteres tem nesse texto.
 window.alert('Erro, Verifique os dados e tente novamente!')
}
else {
    var fsex = document.getElementsByName('radsex')
    var idade = ano - Number(fano.value) //É a propriedade que pega o que foi escrito dentro da caixinha. 
    // O Problema: Por padrão, tudo que vem de um input HTML é considerado TEXTO (String), mesmo que o usuário digite apenas números.
    //Se o usuário digitar 2000, o computador entende como o texto "2000" (entre aspas), e não o valor numérico 2000.
    //Number para converter
    var genero = ''
    var img = document.createElement('img')
    img.setAttribute('id', 'foto')
    if(fsex[0].checked) { // fsex[0]: Representa o primeiro elemento encontrado no código HTML com aquele nome. No seu HTML, o primeiro input radio que aparece é o Masculino.
        genero = 'Homem'
        if(idade >= 0 && idade < 10) {
            img.setAttribute('src', 'images/criançamasc.png')
        } else if (idade >= 10 && idade < 21) {
            img.setAttribute('src', 'images/jovemmasc.png' )
        } else if(idade >= 21 && idade < 50) {
            img.setAttribute('src', 'images/homemadulto.png')
        } else {
            img.setAttribute('src', 'images/homemidoso.png' )
        }
    } else if(fsex[1].checked) { //fsex[1]: Representaria o segundo elemento (o Feminino).
    // checked:
    // Ela só tem dois estados possíveis: 
    // TRUE (Verdadeiro): Se a bolinha estiver pintada/selecionada.
    // FALSE (Falso): Se a bolinha estiver vazia.
        genero = 'Mulher'
         if(idade >= 0 && idade < 10) {
            img.setAttribute('src', 'images/criançafem.png')
        } else if (idade >= 10 && idade < 21) {
            img.setAttribute('src', 'images/jovemfem.png')
        } else if(idade >= 21 && idade < 50) {
            img.setAttribute('src', 'images/mulheradulta.png')
        } else {
            img.setAttribute('src', 'images/mulheridosa.png')
        }
    }
    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
    img.style.margin = 'auto'
    img.style.display = 'block'
    res.appendChild(img)
}



}