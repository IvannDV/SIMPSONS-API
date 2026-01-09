import { Component, OnInit } from '@angular/core';
import { SimpsonsService } from '../services/simpsons';

interface Quote {
  id: number;
  quote: string;
  character: string;
  image?: string;
}

@Component({
  selector: 'app-quotes',
  templateUrl: './quotes.page.html',
  styleUrls: ['./quotes.page.scss'],
  standalone: false,
})
export class QuotesPage implements OnInit {
  allQuotes: Quote[] = [
    { id: 1, quote: "D'oh!", character: 'Homer Simpson', image: '🍩' },
    { id: 2, quote: 'Eat my shorts!', character: 'Bart Simpson', image: '🛹' },
    { id: 3, quote: 'Excellent...', character: 'Mr. Burns', image: '💰' },
    { id: 4, quote: 'Ay caramba!', character: 'Bart Simpson', image: '🛹' },
    { id: 5, quote: "If anyone wants me, I'll be in my room.", character: 'Lisa Simpson', image: '🎷' },
    { id: 6, quote: 'Mmm... donuts.', character: 'Homer Simpson', image: '🍩' },
    { id: 7, quote: "Hi, everybody!", character: 'Dr. Nick', image: '👨‍⚕️' },
    { id: 8, quote: 'Ha-ha!', character: 'Nelson Muntz', image: '👉' },
    { id: 9, quote: 'Hidely-ho, neighborino!', character: 'Ned Flanders', image: '👨' },
    { id: 10, quote: 'Release the hounds!', character: 'Mr. Burns', image: '💰' },
    { id: 11, quote: 'Marge, I agree with you — in theory.', character: 'Homer Simpson', image: '🍩' },
    { id: 12, quote: "Don't have a cow, man!", character: 'Bart Simpson', image: '🛹' },
    { id: 13, quote: 'I bent my Wookiee.', character: 'Ralph Wiggum', image: '👦' },
    { id: 14, quote: 'Me fail English? That\'s unpossible!', character: 'Ralph Wiggum', image: '👦' },
    { id: 15, quote: 'To alcohol! The cause of, and solution to, all of life\'s problems.', character: 'Homer Simpson', image: '🍩' },
    { id: 16, quote: 'I am so smart! S-M-R-T... I mean, S-M-A-R-T!', character: 'Homer Simpson', image: '🍩' },
    { id: 17, quote: 'Kids, you tried your best and you failed miserably. The lesson is, never try.', character: 'Homer Simpson', image: '🍩' },
    { id: 18, quote: 'I\'m not a bad guy! I work hard, and I love my kids. So why should I spend half my Sunday hearing about how I\'m going to Hell?', character: 'Homer Simpson', image: '🍩' },
    { id: 19, quote: 'Stupid Flanders!', character: 'Homer Simpson', image: '🍩' },
    { id: 20, quote: 'Everything\'s coming up Milhouse!', character: 'Milhouse Van Houten', image: '👓' },
    { id: 21, quote: 'I\'m Bart Simpson, who the hell are you?', character: 'Bart Simpson', image: '🛹' },
    { id: 22, quote: 'Just because I don\'t care doesn\'t mean I don\'t understand.', character: 'Homer Simpson', image: '🍩' },
    { id: 23, quote: 'Okily-dokily!', character: 'Ned Flanders', image: '👨' },
    { id: 24, quote: 'I didn\'t think it was physically possible, but this both sucks and blows.', character: 'Bart Simpson', image: '🛹' },
    { id: 25, quote: 'Facts are meaningless. You could use facts to prove anything that\'s even remotely true!', character: 'Homer Simpson', image: '🍩' }
  ];

  quotes: Quote[] = [];
  filteredQuotes: Quote[] = [];
  randomQuote: Quote | null = null;
  loading: boolean = false;
  error: string = '';
  selectedCharacter: string = 'all';
  characters: string[] = [];

  constructor(private simpsonsService: SimpsonsService) { }

  ngOnInit() {
    this.loadQuotes();
  }

  loadQuotes() {
    this.loading = true;
    this.error = '';
    
    // Simular carga de datos
    setTimeout(() => {
      this.quotes = this.allQuotes;
      this.filteredQuotes = this.quotes;
      this.characters = ['all', ...new Set(this.quotes.map(q => q.character))].sort();
      this.loading = false;
      this.getRandomQuote();
    }, 500);
  }

  getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * this.allQuotes.length);
    this.randomQuote = this.allQuotes[randomIndex];
  }

  filterByCharacter(event: any) {
    this.selectedCharacter = event.detail.value;
    
    if (this.selectedCharacter === 'all') {
      this.filteredQuotes = this.quotes;
    } else {
      this.filteredQuotes = this.quotes.filter(q => q.character === this.selectedCharacter);
    }
  }

  shareQuote(quote: Quote) {
    const text = `"${quote.quote}" - ${quote.character}`;
    if (navigator.share) {
      navigator.share({
        title: 'Frase de Los Simpsons',
        text: text
      });
    } else {
      // Copiar al portapapeles
      navigator.clipboard.writeText(text);
      alert('Frase copiada al portapapeles!');
    }
  }
}
