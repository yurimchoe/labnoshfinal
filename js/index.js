$(function () {
    $('.searchclick').click(function () {
        $('.searchtab').toggle()
    })


    $('.tabbutton1 >*').click(function () {
        $('.tabbutton1 >*').removeClass('on')
        $(this).addClass('on')

        let idx = $(this).index()
        $('.tabcontentwrap > *').hide()
        $('.tabcontentwrap > *').eq(idx).show()
    })
    $('.tabbutton1 >*').eq(0).trigger('click')

     $(window).on('scroll resize', function () {
  const $btn = $('.gotop');
  const $footer = $('footer');
  const btnH = $btn.outerHeight();
  const gap = 20;

  const scrollTop = $(window).scrollTop();
  const winH = $(window).height();
  const footerTop = $footer.offset().top;

  if (scrollTop >= 500) {
    $btn.fadeIn();
  } else {
    $btn.fadeOut();
  }

  const btnBottomInDoc = scrollTop + winH - 40; // 

  if (btnBottomInDoc + btnH + gap > footerTop) {
    $btn.addClass('is-stop').css({
      position: 'absolute',
      top: footerTop - btnH - gap
    });
  } else {
    $btn.removeClass('is-stop').css({
      position: 'fixed',
      top: '',
      bottom: '40px'
    });
  }
}).trigger('scroll');

$('.gotop').click(function (e) {
  e.preventDefault();
  $('html, body').animate({
    scrollTop: 0
  }, 700);
});


})