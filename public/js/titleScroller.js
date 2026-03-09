(function titleScroller(text) {
    document.title = text;
    setTimeout(function () {
        titleScroller(text.substring(1) + text.substring(0, 1));
    }, 400);
}("Homepage "));
