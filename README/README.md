test: "It should return 1 if a passage has just one word."
code:
const text = "hello";
wordCount(text);
Expected Output: 1

Test: "It should return 2 if a passage has two words."
code:
wordCount(text);
Expected Output:2

Test: "It should return 0 for an empty string."
code: wordCount("");
Expected Output:0

text: "it should return 0 for a string that is only spaces."
code:wordCount("  ");
Expected Output:0
 it's a quick fix:

 test: "it should not count number as word"
  code: wordCounter("hi there 77 19");
  Expected Output:2

  Describe: numberOfOccurrencesInText()
  Text:"it should return 0 occurrences of word for an empty string."
  code:
  const text ="";
  const word= "red";
  numberOfOccurrencesInText(word,text);
  Expected OutPut:0

  Text:"it should return 1 occurrences of a word when the word and the text are the same"
  code:
  const text ="red";
  const word = "red";
   numberOfOccurrencesInText(word,text);
   Expected Output: 1

   Test: "It should return 0 occurrences of a word when the word and the text are different."
Code:
const text = "red";
const word = "blue";
numberOfOccurrencesInText(word, text);
Expected Output: 0

