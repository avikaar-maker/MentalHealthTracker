// Sample questions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
    return array;
}


const questions = [
    {q:"Do you feel stressed often?", options:["Never","Sometimes","Often","Always"]},
    {q:"Do you feel motivated in daily tasks?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you sleep well at night?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you enjoy social interactions?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you feel anxious about future?", options:["Never","Sometimes","Often","Always"]},
    {q:"Do you practice any hobby?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you feel productive daily?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you maintain healthy diet?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you feel relaxed on weekends?", options:["Always","Often","Sometimes","Never"]},
    {q:"Do you take breaks during work/study?", options:["Always","Often","Sometimes","Never"]}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];

// Elements
const welcomeSection = document.getElementById('welcomeSection');
const instructionSection = document.getElementById('instructionSection');
const quizSection = document.getElementById('quizSection');
const resultSection = document.getElementById('resultSection');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');

document.getElementById('startBtn').addEventListener('click',()=>{
    welcomeSection.style.display='none';
    instructionSection.style.display='flex';
});

// document.getElementById('startQuizBtn').addEventListener('click',()=>{
//     instructionSection.style.display='none';
//     quizSection.style.display='flex';
//     showQuestion();
// });

document.getElementById('startQuizBtn').addEventListener('click',()=>{
    instructionSection.style.display='none';
    quizSection.style.display='flex';
    shuffleArray(questions);
    showQuestion();
});


function showQuestion(){
    const q = questions[currentQuestion];
    questionText.innerText = `Q${currentQuestion+1}. ${q.q}`;
    optionsContainer.innerHTML = '';
    q.options.forEach((opt,index)=>{
        const btn = document.createElement('button');
        btn.classList.add('optionBtn');
        btn.innerText = opt;
        if(selectedAnswers[currentQuestion]===index) btn.classList.add('selected');
        btn.addEventListener('click',()=>{
            selectedAnswers[currentQuestion]=index;
            Array.from(optionsContainer.children).forEach(b=>b.classList.remove('selected'));
            btn.classList.add('selected');
        });
        optionsContainer.appendChild(btn);
    });
}

document.getElementById('nextBtn').addEventListener('click',()=>{
    if(currentQuestion<questions.length-1){ currentQuestion++; showQuestion(); }
    else showResult();
});

document.getElementById('prevBtn').addEventListener('click',()=>{
    if(currentQuestion>0){ currentQuestion--; showQuestion(); }
});

function showResult(){
    quizSection.style.display='none';
    resultSection.style.display='flex';

    // Calculate score (positive answer is first option)
    score = selectedAnswers.reduce((acc,ans,index)=>{
        return acc + (ans===0 ? 4 : ans===1 ? 3 : ans===2 ? 2 : 1);
    },0);
    const maxScore = questions.length*4;
    const scorePercent = Math.round((score/maxScore)*100);

    document.getElementById('scoreValue').innerText=`${scorePercent}%`;

    // Mood & Emoji
    let mood='',emoji='';
    if(scorePercent<=25){ mood="Bad"; emoji="😞"; }
    else if(scorePercent<=50){ mood="Okay"; emoji="😐"; }
    else if(scorePercent<=75){ mood="Good"; emoji="🙂"; }
    else{ mood="Excellent"; emoji="🎉"; }

    document.getElementById('moodMessage').innerText=mood;
    document.getElementById('moodEmoji').innerText=emoji;

    // Suggestions
    let suggestionsText='';
    if(scorePercent<=25) suggestionsText="Consider taking breaks, talking to friends, and practicing mindfulness daily.";
    else if(scorePercent<=50) suggestionsText="Maintain consistency in self-care and positive habits.";
    else if(scorePercent<=75) suggestionsText="Great work! Keep healthy routines and positive practices.";
    else suggestionsText="Excellent! You’re doing great. Keep up your self-care and inspire others!";
    document.getElementById('suggestions').innerText=suggestionsText;

    // Pie Chart
    const ctx=document.getElementById('pieChart').getContext('2d');
    const gradient=ctx.createLinearGradient(0,0,0,400);
    gradient.addColorStop(0,'#10b981'); gradient.addColorStop(1,'#34d399');

    new Chart(ctx,{
        type:'doughnut',
        data:{
            datasets:[{data:[scorePercent,100-scorePercent],backgroundColor:[gradient,'#d1fae5'],borderWidth:2,borderColor:'#064e3b'}],
            labels:['Positive','Remaining']
        },
        options:{cutout:'65%',plugins:{legend:{display:false}}}
    });

    // Celebration
    if(scorePercent>75){
        const confettiDiv=document.createElement('div');
        confettiDiv.classList.add('confetti');
        document.body.appendChild(confettiDiv);
        setTimeout(()=>{ confettiDiv.remove(); },5000);
    }
}
