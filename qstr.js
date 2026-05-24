let btn_pressed=0
let qst=0
let score=0
let quizname=0

//TEMPORÄR PLACEHOLDER SKA VARA EXTERN FIL SENARE VIKTIGT FÖR ATT NÅGOT SKA FUNKA
try{
    readinf=request.get("vad nu json filen heter")
}
catch{
    readinf={
        "quizname":{
            "qst_0":{
                "qstin":"which uniqe weapon is the one that deals most damage per shot",
                "btn_txt_01":"christines COS silcencer rifle",
                "btn_txt_02":"elijahs jury rigged tesla cannon",
                "btn_txt_03":"dinner bell",
                "btn_txt_04":"holorifle",
                "btn_txt_05":"oh baby!",
                "crrctbtn":4
            },
            "qst_1":{
                "qstin":"from which faction can you loot the 'red victory' grenade launcher",
                "btn_txt_01":"ceasars legion",
                "btn_txt_02":"new california republic",
                "btn_txt_03":"brotherhood of steel",
                "btn_txt_04":"new vegas strip",
                "btn_txt_05":"followers of the apocalypse",
                "crrctbtn":1
            },
            "qst_2":{
                "qstin":"which of these weapons is found in the big empty",
                "btn_txt_01":"christines COS silcencer rifle",
                "btn_txt_02":"elijahs jury rigged tesla cannon",
                "btn_txt_03":"dinner bell",
                "btn_txt_04":"holorifle",
                "btn_txt_05":"oh baby!",
                "crrctbtn":2
            },
            "qst_3":{
                "qstin":"from which faction did caesar arise",
                "btn_txt_01":"brotherhood of steel",
                "btn_txt_02":"enclave",
                "btn_txt_03":"one of the vaults",
                "btn_txt_04":"new california republic",
                "btn_txt_05":"followers of the apocalypse",
                "crrctbtn":5
            },
            "qst_4":{
                "qstin":"which of these is closest to mister houses age",
                "btn_txt_01":"30",
                "btn_txt_02":"50",
                "btn_txt_03":"100",
                "btn_txt_04":"175",
                "btn_txt_05":"250",
                "crrctbtn":5
            },
        }
    }
}

function quiz_start(){
    document.getElementById("strtbtn").style.display = "none"
    questionshower()   
}

function questionshower(){
let currentQuestion = readinf["quizname"]["qst_" + qst]

    document.getElementById("question_display").innerText =
        currentQuestion.qstin

    document.getElementById("btn1").innerText =
        currentQuestion.btn_txt_01

    document.getElementById("btn2").innerText =
        currentQuestion.btn_txt_02

    document.getElementById("btn3").innerText =
        currentQuestion.btn_txt_03

    document.getElementById("btn4").innerText =
        currentQuestion.btn_txt_04

    document.getElementById("btn5").innerText =
        currentQuestion.btn_txt_05
}
function ending_screen(){
let buttons = document.getElementById("questioneer")
buttons.className="none"
let ending_text=document.getElementById("ending_text")
let endscreen_alpha=document.getElementById("none")
if(score<Object.keys(readinf["quizname"]).length/2){
    endscreen_alpha.id="endscreen_loss"
    ending_text.innerHTML=" well this went poorly, now didn't it?<br> it seems you only got "+score+"/"+Object.keys(readinf["quizname"]).length+"<br> better luck next time"
}
if(score>=Object.keys(readinf["quizname"]).length/2){
ending_text.innerHTML="congratulations! you've finished the quiz! <br>good job getting over half the answers right! <br> you got a score of "+score+"/"+Object.keys(readinf["quizname"]).length 
endscreen_alpha.id="endscreen_win"
}
}

function answer_selector() {
    let currentQuestion = readinf["quizname"]["qst_" + qst]
    if (currentQuestion.crrctbtn == btn_pressed) {
        score += 1
    }
    qst += 1
    if (qst >= Object.keys(readinf["quizname"]).length) {
        ending_screen()
        return
    }

    questionshower()
}