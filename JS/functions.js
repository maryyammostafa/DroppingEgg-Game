function startGame() {
    moveEgg(eggs[0], Math.random() * 4 + 1);
    moveEgg(eggs[1], Math.random() * 2 + 1);
    moveEgg(eggs[2], Math.random() * 3 + 1);

    isEggHunted(eggs[0]);
    isEggHunted(eggs[1]);
    isEggHunted(eggs[2]);

    let game = requestAnimationFrame(startGame);
    if(lifeScore <= 0){
        cancelAnimationFrame(game);
        $(".start h4").text("Game Over Try Again! ^-^").slideDown(1000);
        if (highest > localStorage.getItem("highestScore")){
            updateLocalStorage();
        }
    }
}

function moveEgg(egg,speed) {
    let top = $(egg).offset().top,
        indexOfEgg = eggs.index(egg);
    if (top <= basket.offset().top + basket.outerHeight(true)){
        $(egg).offset({
            top : top + Math.random() * speed + 1
        })
    }
    else{
        if(lifeScore > 0){
            $(egg).offset({
                top : 150
            })
            brokenEggs.eq(indexOfEgg).fadeIn(10).delay(500).fadeOut(300);
            $(".life").text(--lifeScore);
        }
    }
}

function resetGame(){
    eggs.each(function (i,egg){
        $(egg).offset({
            top : 150
        })    
    });
    lifeScore = 10;
    score = 0;
    $(".life").text(lifeScore);
    $(".score").text(score);
}

function isEggHunted(egg){
    if(collision(basket,egg)){
        $(".score").text(++score);
        $(egg).offset({
            top : 150
        })
        if (score > highest){
            $(".highest").text(++highest);
        }
    }
}

function collision(item1,item2){
    let tBasket = $(item1).offset().top,
        lBasket = $(item1).offset().left,
        bBasket = tBasket + $(item1).outerHeight(true),
        rBasket = lBasket+ $(item1).outerWidth(true),
        tEgg = $(item2).offset().top,
        lEgg = $(item2).offset().left,
        bEgg = tEgg + $(item2).outerHeight(true),
        rEgg = lEgg+ $(item2).outerWidth(true);

    return !(bEgg < tBasket || lEgg > rBasket || tEgg > bBasket || rEgg < lBasket);
}

function updateLocalStorage(){
    localStorage.setItem("highestScore", highest);
    $(".highest").text(highest);
}