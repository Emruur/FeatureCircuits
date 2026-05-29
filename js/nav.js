(function () {
  var inSrc = window.location.pathname.includes('/src/');
  var base  = inSrc ? './'  : './src/';
  var home  = inSrc ? '../' : './';

  var pages = [
    { label: 'Introduction', href: base + 'introduction.html' },
    { label: 'Background',   href: base + 'background.html'   },
    { label: 'Core Methods', href: base + 'core-methods.html' },
    { label: 'Circuits',     href: base + 'circuits.html'     },
    { label: 'Results',      href: base + 'results.html'      },
    { label: 'Discussion',   href: base + 'discussion.html'   },
    { label: 'References',   href: base + 'references.html'   },
  ];

  var current = window.location.pathname.split('/').pop() || 'index.html';

  var links = pages.map(function (p) {
    var cls = 'nav-link' + (current === p.href.split('/').pop() ? ' active' : '');
    return '<a href="' + p.href + '" class="' + cls + '">' + p.label + '</a>';
  }).join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<nav class="site-nav">' +
      '<div class="nav-inner">' +
        '<a href="' + home + 'index.html" class="nav-brand">Feature Circuits in LLMs</a>' +
        '<div class="nav-links" id="nav-links">' + links + '</div>' +
        '<button class="nav-toggle" id="nav-toggle" aria-label="Menu">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>' +
    '</nav>'
  );

  document.getElementById('nav-toggle').addEventListener('click', function () {
    document.getElementById('nav-links').classList.toggle('open');
  });
})();
