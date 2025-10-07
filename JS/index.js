let basket = $(".basket"),
    eggs = $(".egg"),
    brokenEggs = $(".broken"),
    lifeScore = 10,
    score = 0,
    highest = 0;

if(localStorage.getItem("highestScore") == null){
    updateLocalStorage();
}
else{
    highest = localStorage.getItem("highestScore");
    $(".highest").text(highest);
}

$(window).on("pointermove", function (e) {
    if(e.pointerType === "mouse" || e.pointerType === "touch"){
        if(e.pageX >= basket.outerWidth(true)*0.5 && e.pageX <= ($(window).outerWidth(true) - basket.outerWidth(true)*0.5)){
            basket.offset({
                left: e.pageX - (basket.outerWidth(true) * 0.5)
            });
        }
    }
});

$(".start h4").click(function (e) {
    $(this).slideUp(1000,() => {
        resetGame();
        startGame();
    });
});