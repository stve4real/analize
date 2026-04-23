function wordCount(text){  
    if (text.trim().length === 0){
        return 0;
    }
    let wordCount = 0;
    const wordArray = text.split("");
    wordArray.forEach(function(element){
        if(!Number(element)){
          wordCount++;
        
        }
    });
    return wordCount;
} 

function numberOfOccurencesInText(word,text){
    if(text.trim().length === 0){
        return 0;
    }
    const wordArray = text.split(" ");
    let wordCount = 0;
    wordArray.forEach(function(element){
        if(element.toLowerCase().includes.tolowerCase()){
            wordCount++;
        }
    })
    return wordCount;
}

$(document).ready(function(){
    $("form#word-counter").submit(function(event){
        event.preventDefault();
        const passage = $("#text-passage").val();
        const word =$("#word").val();
        const wordCount = wordCounter(word,passage);
        const OccurrencesOfWord = numberOfOccurencesInText(word,passage);
        $("#total-count").html(wordCount);
        $("#selected-count").html(OccurrencesOfWord);
        $("#results").show();

    })
})
        
        