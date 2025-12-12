document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a.btn.btn-sm.btn-danger, a.btn.btn-danger').forEach(function(el){
    el.addEventListener('click', function(ev){
      if(!confirm('¿Estás seguro que deseas eliminar este elemento?')){
        ev.preventDefault();
      }
    });
  });
});
