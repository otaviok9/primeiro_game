let des = document.getElementById('des').getContext('2d')
//console.log(des)

const carro = new Carro(225,600,50,50,'red')
const carro2 = new Carro2(50,-100,50,50,'orange')
const carro3 = new Carro2(120,-230,50,50,'darkblue')
const carro4 = new Carro2(220,-350,50,50,'yellow')
const carro5 = new Carro2(300,-480,50,50,'gray')

document.addEventListener('keydown', (e) =>{
    // console.log(e)
    if(e.key == 'd'){
        carro.dir +=5
        console.log(carro.dir)
    }else if(e.key == 'a'){
        carro.dir -=5
        console.log(carro.dir)
    }
})

document.addEventListener('keyup', (e) =>{
    console.log(e)
    if(e.key == 'd'){
        carro.dir =0
        console.log(carro.dir)
    }else if(e.key == 'a'){
        carro.dir =0
        console.log(carro.dir)
    }
})


function desenha(){
    carro.des_ret()
    carro2.des_ret()
    carro3.des_ret()
    carro4.des_ret()
    carro5.des_ret()

}

function atualiza(){
    carro.mov_car()
    carro2.mov_car()
    carro3.mov_car()
    carro4.mov_car()
    carro5.mov_car()
}


function main(){
    des.clearRect(0,0,500,700)
    desenha()
    atualiza()

    //função recursiva do canvas para renderizar a tela
    //função que chama a função main a cada frame, ou seja, 60 vezes por segundo
    requestAnimationFrame(main)
}

main()
// 16ms que equivale a 60fps, ou seja, 60 frames por segundo
// setInterval(main, 16)   