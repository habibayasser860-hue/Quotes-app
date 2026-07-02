var quotes=[
    {
     quote:"A room without books is like a body without a soul.",
    author:"Marcus Tullius Cicero"
    },
    {
    quote:"Insanity is doing the same thing, over and over again.",
    author:"Narcotics Anonymous"   
    },
     {
    quote:"So many books, so little time.",
    author:"Frank Zappa"   
    },
    {
    quote:"A friend is someone who knows all about you and still loves you.",
    author:"Elbert Hubbard"   
    },
     {
    quote:"Always forgive your enemies; nothing annoys them so much.",
    author:"Oscar Wilde"   
    },
     {
    quote:"I'm selfish, impatient and a little insecure. I make mistakes.",
    author:"Marilyn Monroe"   
    },
     {
    quote:"Without music, life would be a mistake.",
    author:"Friedrich Nietzsche"   
    },
     {
    quote:"We accept the love we think we deserve.",
    author:"Stephen Chbosky"   
    },
     {
    quote:"Two things are infinite: the universe and human stupidity.",
    author:"Albert Einstein"   
    },
     {
    quote:"In three words I can sum up everything I've learned about life: it goes on.",
    author:"Robert Frost"   
    },
     {
    quote:"Be the change that you wish to see in the world.",
    author:" Mahatma Gandhi"   
    },
     {
    quote:"You only live once, but if you do it right, once is enough.",
    author:" Mae West "   
    },
];

function getQuote() {

    var randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML =
    quotes[randomIndex].quote;

    document.getElementById("author").innerHTML =
    quotes[randomIndex].author;

}
