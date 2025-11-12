$(document).ready(function () {
  menuTop();
  menuPosition();
  anchorsClick();
  activeMenuPoint();
  selectCustom();
  agreementCheck();
  rulesSteps();
  $('#rules').length ? stepActive() : false;
  $('#wrapMap').length ? mapHolder() : false;
});

$(window).scroll(function() {
  menuPosition();
})

function menuTop(){
  let menu = $('.menu-top--nav');
  let menuLink = $('.menu-top--nav-link');
  let menuBtn = $('.js-mob-btn');
  let btnOpen = $('.js-mob-btn .menu-open');
  let btnClose = $('.js-mob-btn .menu-close');
  btnOpen.addClass('active');

  function menuShow(){
    btnOpen.removeClass('active');
    menu.addClass('active');
    btnClose.addClass('active');
    $('body').addClass('menu-show');
  }
  function menuHide(){
    btnOpen.addClass('active');
    menu.removeClass('active');
    btnClose.removeClass('active');
    $('body').removeClass('menu-show');
  }

  menuBtn.click(function (){
    if(btnOpen.hasClass('active')){
      menuShow();
    } else {
      menuHide();
    }
  });

  menuLink.click(function (){
    menuHide();
  });

  $(document).mouseup( function(e){
    var div = $( ".menu-top--nav-overlay" );
    if ( div.is(e.target) && div.has(e.target).length === 0 ) {
      menuHide();
    }
  });
}
function menuPosition() {
  $(this).scrollTop() > 50 ? $('.menu-top').addClass('bg-dark') : $('.menu-top').removeClass('bg-dark');
}
function anchorsClick() {
  $(".menu-top--nav-link[href*='#']").on("click", function (event) {
    event.preventDefault();
    let winW = $(window).width();
    let id  = $(this).attr('href');
    let top = $(id).offset().top;

    if (winW >= 992){
      $('body,html').animate({scrollTop: top - 80}, 1000);
    }
    else if (winW < 991){
      $('body,html').animate({scrollTop: top - 60}, 1000);
    }
  });
}
function activeMenuPoint() {
  // Cache selectors
  var lastId,
      topMenu = $("#top-menu"),
      topMenuHeight = topMenu.outerHeight() + 15,
      // All list items
      menuItems = topMenu.find("a"),
      // Anchors corresponding to menu items
      scrollItems = menuItems.map(function() {
        var item = $($(this).attr("href"));
        if (item.length) {
          return item;
        }
      });


// Bind to scroll
  $(window).scroll(function() {
    // Get container scroll position
    var fromTop = $(this).scrollTop() + topMenuHeight + 50;
    // Get id of current scroll item
    var cur = scrollItems.map(function() {
      if ($(this).offset().top < fromTop)
        return this;
    });
    // Get the id of the current element
    cur = cur[cur.length - 1];
    var id = cur && cur.length ? cur[0].id : "";

    if (lastId !== id) {
      lastId = id;
      // Set/remove active class
      menuItems
          .parent().removeClass("active")
          .end().filter("[href='#" + id + "']").parent().addClass("active");
    }
  });
}
function selectCustom() {
  $('.select').each(function() {
    const _this = $(this),
        selectOption = _this.find('option'),
        selectOptionLength = selectOption.length,
        selectedOption = selectOption.filter(':selected'),
        duration = 450; // длительность анимации

    _this.hide();
    _this.wrap('<div class="select"></div>');
    $('<div>', {
      class: 'new-select',
      text: _this.children('option:disabled').text()
    }).insertAfter(_this);

    const selectHead = _this.next('.new-select');
    $('<div>', {
      class: 'new-select__list'
    }).insertAfter(selectHead);

    const selectList = selectHead.next('.new-select__list');
    for (let i = 1; i < selectOptionLength; i++) {
      $('<div>', {
        class: 'new-select__item',
        html: $('<span>', {
          text: selectOption.eq(i).text()
        })
      })
          .attr('data-value', selectOption.eq(i).val())
          .appendTo(selectList);
    }

    const selectItem = selectList.find('.new-select__item');
    selectList.slideUp(0);
    selectHead.on('click', function() {
      if ( !$(this).hasClass('on') ) {
        $(this).addClass('on');
        selectList.slideDown(duration);

        selectItem.on('click', function() {
          let chooseItem = $(this).data('value');

          $('select').val(chooseItem).attr('selected', 'selected');
          selectHead.text( $(this).find('span').text() );

          selectList.slideUp(duration);
          selectHead.removeClass('on');
        });

      } else {
        $(this).removeClass('on');
        selectList.slideUp(duration);
      }
    });
  });
}
function mapHolder() {
// создаём элемент <div>, который будем перемещать вместе с указателем мыши пользователя
  var mapTitle = document.createElement('div');
  mapTitle.className = 'mapTitle';
// вписываем нужный нам текст внутрь элемента
  mapTitle.textContent = 'Для активации карты нажмите по ней';
// добавляем элемент с подсказкой последним элементов внутрь нашего <div> с id wrapMap
  wrapMap.appendChild(mapTitle);
// по клику на карту
  wrapMap.onclick = function () {
    // убираем атрибут "style", в котором прописано свойство "pointer-events"
    this.children[0].removeAttribute('style');
    // удаляем элемент с интерактивной подсказкой
    mapTitle.parentElement.removeChild(mapTitle);
  }
// по движению мыши в области карты
  wrapMap.onmousemove = function (event) {
    // показываем подсказку
    mapTitle.style.display = 'block';
    // двигаем подсказку по области карты вместе с мышкой пользователя
    if (event.offsetY > 10) mapTitle.style.top = event.offsetY + 20 + 'px';
    if (event.offsetX > 10) mapTitle.style.left = event.offsetX + 20 + 'px';
  }
// при уходе указателя мыши с области карты
  wrapMap.onmouseleave = function () {
    // прячем подсказку
    mapTitle.style.display = 'none';
  }
}
function agreementCheck() {
  let sendButtonCall = $('#callModal button[type="submit"]');
  let sendButtonService = $('#serviceModal button[type="submit"]');
  sendButtonCall.attr('disabled', true);
  sendButtonService.attr('disabled', true);
  $('.modal-check.js-agreement').click(function (){
    $('#modalCheckCall').is(':checked') ? sendButtonCall.attr('disabled', false) : sendButtonCall.attr('disabled', true);
    $('#modalCheckService').is(':checked') ? sendButtonService.attr('disabled', false) : sendButtonService.attr('disabled', true);
  });

  let buttonMask = $('.feedback-form .js-btn-submit');
  let sendButton = $('.js-btn-submit button[type="submit"]');
  sendButton.attr('disabled', true);
  buttonMask.addClass('js-disabled');
  $('.feedback-form--label.js-agreement').click(function () {
    $(this).removeClass('trembling');
    if ($(this).parents('.feedback-form').find('.js-agreement input').is(':checked')) {
      $(this).parents('.feedback-form').find('.js-btn-submit button[type="submit"]').attr('disabled', false);
      $(this).parents('.feedback-form').find('.js-btn-submit').removeClass('js-disabled');
    } else {
      $(this).parents('.feedback-form').find('.js-btn-submit button[type="submit"]').attr('disabled', true);
      $(this).parents('.feedback-form').find('.js-btn-submit').addClass('js-disabled');
      $(this).removeClass('trembling');
    }
  });

  buttonMask.hover(function () {
    if( $(this).hasClass('js-disabled') ) {
      $('.feedback-form--label.js-agreement').addClass('trembling');
      setTimeout(function() {
        $('.feedback-form--label.js-agreement').removeClass('trembling');
      }, 300);
    } else {
      false
    }
  });

  buttonMask.click(function () {
    if( $(this).hasClass('js-disabled') ) {
      $('.feedback-form--label.js-agreement').removeClass('trembling');
      setTimeout(function () {
        $('.feedback-form--label.js-agreement').addClass('trembling');
      }, 100);
    }
  });
}

function rulesSteps() {
  $('.js-step').each(function (i){
    $(this).attr('data-step', 1+i++)
  });



  $(window).scroll(function() {
    $('#rules').length ? stepActive() : false;
  });
}

function stepActive(){
  let step1 = $(".js-step[data-step='1']");
  let step2 = $(".js-step[data-step='2']");
  let step3 = $(".js-step[data-step='3']");
  let step4 = $(".js-step[data-step='4']");

  let step1Position = $('#rules').offset().top-80;
  let step2Position = step1.offset().top-80;
  let step3Position = step2.offset().top-80;
  let step4Position = step3.offset().top-80;

  let progressLine = $('.js-progressbar--line');

  let step1Height = '0';
  let step2Height = step1.outerHeight()/2 + step2.outerHeight()/2;
  let step3Height = step1.outerHeight()/2 + step2.outerHeight() + step3.outerHeight()/2;
  let step4Height = '100%';


  step4.addClass('last');
  $('.js-progressbar').css({
    'height': step1.outerHeight()/2 + step2.outerHeight() + step3.outerHeight()  + step3.outerHeight()/2,
    'top' : step1.outerHeight()/2 + 15
  })


  if($(this).scrollTop() > step1Position){
    step1.addClass('active');
    progressLine.addClass('step1').css('height', step1Height);
  } else {
    step1.removeClass('active');
    progressLine.removeClass('step1');
  }
  if($(this).scrollTop() > step2Position){
    step2.addClass('active');
    progressLine.addClass('step2').css('height', step2Height);
  } else {
    step2.removeClass('active');
    progressLine.removeClass('step2');
  }
  if($(this).scrollTop() > step3Position){
    step3.addClass('active');
    progressLine.addClass('step3').css('height', step3Height);
  } else {
    step3.removeClass('active');
    progressLine.removeClass('step3');
  }
  if($(this).scrollTop() > step4Position){
    step4.addClass('active');
    progressLine.addClass('step4').css('height', step4Height);
  } else {
    step4.removeClass('active');
    progressLine.removeClass('step4');
  }
}
