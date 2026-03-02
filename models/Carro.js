class Obj{
    constructor(x,y,w,h,a){
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.a = a;
    }

    des_ret(){
        des.fillStyle = this.a
        des.fillRect(this.x,this.y,this.w,this.h,this.a)
    }
}

class Carro extends Obj{
    dir = 0

    mov_car(){
        this.x += this.dir
        if(this.x > 448){
            this.x = 448
    }else if(this.x <= 2){
            this.x = 2
        }
    }
}

class Carro2 extends Obj{
    dir = 0

    pos_x(){
        // quadrado tem 50 px e sobra 2px para esquerda e direita, ou seja, 52px para o carro começar a aparecer e 448px para o carro não sair da tela
        return Math.floor((Math.random() * (448 - 52 + 1)) + 52)
    }

    mov_car(){

        // velocidade de descida de 5 em 5px
        this.y += 5
        if(this.y > 752){
            this.y = -100
            this.x = this.pos_x()
        }
    }
}