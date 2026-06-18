(function () {
  const FALLBACK_QUOTES = [
    { content: 'The journey of a thousand miles begins with a single step.', author: 'Lao Tzu', tags: ['wisdom'] },
    { content: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein', tags: ['inspirational'] },
    { content: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius', tags: ['wisdom'] },
    { content: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', tags: ['success'] },
    { content: 'Life is what happens when you\'re busy making other plans.', author: 'John Lennon', tags: ['life'] },
    { content: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt', tags: ['inspirational'] },
    { content: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama', tags: ['happiness'] },
    { content: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb', tags: ['wisdom'] },
    { content: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill', tags: ['success'] },
    { content: 'Be the change you wish to see in the world.', author: 'Mahatma Gandhi', tags: ['inspirational'] },
    { content: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins', tags: ['inspirational'] },
    { content: 'Everything you\'ve ever wanted is on the other side of fear.', author: 'George Addair', tags: ['life'] },
    { content: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt', tags: ['success'] },
    { content: 'The mind is everything. What you think you become.', author: 'Buddha', tags: ['wisdom'] },
    { content: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein', tags: ['success'] },
    { content: 'Two roads diverged in a wood, and I took the one less traveled by.', author: 'Robert Frost', tags: ['life'] },
    { content: 'I have not failed. I\'ve just found 10,000 ways that won\'t work.', author: 'Thomas Edison', tags: ['success'] },
    { content: 'The greatest glory in living lies not in never falling, but in rising every time we fall.', author: 'Nelson Mandela', tags: ['inspirational'] },
    { content: 'Your time is limited, so don\'t waste it living someone else\'s life.', author: 'Steve Jobs', tags: ['life'] },
    { content: 'If you want to lift yourself up, lift up someone else.', author: 'Booker T. Washington', tags: ['happiness'] },
    { content: 'The only limit to our realization of tomorrow is our doubts of today.', author: 'Franklin D. Roosevelt', tags: ['inspirational'] },
    { content: 'Do not go where the path may lead, go instead where there is no path and leave a trail.', author: 'Ralph Waldo Emerson', tags: ['wisdom'] },
    { content: 'It is during our darkest moments that we must focus to see the light.', author: 'Aristotle', tags: ['wisdom'] },
    { content: 'Whoever is happy will make others happy too.', author: 'Anne Frank', tags: ['happiness'] },
    { content: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney', tags: ['success'] },
    { content: 'Spread love everywhere you go. Let no one ever come to you without leaving happier.', author: 'Mother Teresa', tags: ['happiness'] },
    { content: 'When you reach the end of your rope, tie a knot in it and hang on.', author: 'Franklin D. Roosevelt', tags: ['inspirational'] },
    { content: 'Always remember that you are absolutely unique. Just like everyone else.', author: 'Margaret Mead', tags: ['life'] },
    { content: 'Don\'t judge each day by the harvest you reap but by the seeds that you plant.', author: 'Robert Louis Stevenson', tags: ['wisdom'] },
    { content: 'The computer was born to solve problems that did not exist before.', author: 'Bill Gates', tags: ['technology'] },
    { content: 'Any sufficiently advanced technology is indistinguishable from magic.', author: 'Arthur C. Clarke', tags: ['technology'] },
    { content: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs', tags: ['technology'] },
    { content: 'The secret of getting ahead is getting started.', author: 'Mark Twain', tags: ['success'] },
    { content: 'You miss 100% of the shots you don\'t take.', author: 'Wayne Gretzky', tags: ['success'] },
    { content: 'Whether you think you can or you think you can\'t, you\'re right.', author: 'Henry Ford', tags: ['wisdom'] },
  ];

  let currentQuote = FALLBACK_QUOTES[0];
  let useApi = true;

  const els = {
    quoteText: document.getElementById('quote-text'),
    quoteAuthor: document.getElementById('quote-author'),
    quoteCategory: document.getElementById('quote-category'),
    quoteSource: document.getElementById('quote-source'),
    categoryFilter: document.getElementById('category-filter'),
    newQuote: document.getElementById('new-quote'),
    copyQuote: document.getElementById('copy-quote'),
    shareQuote: document.getElementById('share-quote'),
    loader: document.getElementById('loader'),
    toast: document.getElementById('toast'),
  };

  function displayQuote(quote, source) {
    els.quoteText.classList.add('fade');
    setTimeout(() => {
      els.quoteText.textContent = '"' + quote.content + '"';
      els.quoteAuthor.textContent = '— ' + quote.author;
      const tag = quote.tags ? quote.tags[0] : 'general';
      els.quoteCategory.textContent = tag;
      els.quoteSource.textContent = source;
      els.quoteText.classList.remove('fade');
    }, 200);
    currentQuote = quote;
  }

  function getFallbackQuote(category) {
    let pool = FALLBACK_QUOTES;
    if (category) {
      pool = FALLBACK_QUOTES.filter((q) => q.tags && q.tags.includes(category));
      if (pool.length === 0) pool = FALLBACK_QUOTES;
    }
    let quote;
    do {
      quote = pool[Math.floor(Math.random() * pool.length)];
    } while (quote.content === currentQuote.content && pool.length > 1);
    return quote;
  }

  async function fetchQuote() {
    const category = els.categoryFilter.value;
    els.loader.classList.remove('hidden');

    if (useApi) {
      try {
        let url = 'https://api.quotable.io/random';
        if (category) url += '?tags=' + encodeURIComponent(category);
        const res = await fetch(url);
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        displayQuote({ content: data.content, author: data.author, tags: data.tags || [category || 'general'] }, 'live');
        els.loader.classList.add('hidden');
        return;
      } catch {
        useApi = false;
      }
    }

    const quote = getFallbackQuote(category);
    displayQuote(quote, 'fallback');
    els.loader.classList.add('hidden');
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    setTimeout(() => els.toast.classList.add('hidden'), 2500);
  }

  els.newQuote.addEventListener('click', fetchQuote);
  els.categoryFilter.addEventListener('change', fetchQuote);

  els.copyQuote.addEventListener('click', async () => {
    const text = '"' + currentQuote.content + '" — ' + currentQuote.author;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    } catch {
      showToast('Could not copy');
    }
  });

  els.shareQuote.addEventListener('click', async () => {
    const text = '"' + currentQuote.content + '" — ' + currentQuote.author;
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch { /* user cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied for sharing!');
      } catch {
        showToast('Sharing not supported');
      }
    }
  });

  displayQuote(FALLBACK_QUOTES[0], 'fallback');
})();
