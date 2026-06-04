  function ver_pagina(pagina){
  $('.mtn-activo')[0].classList.remove('mtn-activo');
  $('.btn-activo')[0].classList.remove('btn-activo');

    $(`#mtn-${pagina}`)[0].classList.add('mtn-activo');
    $(`#btn-${pagina}`)[0].classList.add('btn-activo');
  }