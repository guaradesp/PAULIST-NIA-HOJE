/* Datas comemorativas do site.
   Cada linha liga um tema sozinho entre "de" e "ate" (mês-dia, horário de São Paulo, os dois dias incluídos), todo ano.
   O visual de cada tema fica em temas/<id>.css e temas/<id>.js, com os desenhos em temas/<id>/.
   Para ver um tema fora da data, abra o site com ?tema=natal no fim do endereço. Para ver sem tema, ?tema=nenhum. */
window.DATAS=[
  {id:"natal",nome:"Natal",de:"12-20",ate:"12-26"},
  {id:"ano-novo",nome:"Ano-Novo",de:"12-30",ate:"01-02"}
];
(function(){
  var hoje="",pedido=null,f=null;
  try{hoje=new Date().toLocaleDateString("en-CA",{timeZone:"America/Sao_Paulo"}).slice(5);}catch(e){}
  try{pedido=new URLSearchParams(location.search).get("tema");}catch(e){}
  window.DATAS.forEach(function(d){
    var vale=d.de<=d.ate?(hoje>=d.de&&hoje<=d.ate):(hoje>=d.de||hoje<=d.ate);
    if(pedido?d.id===pedido:vale)f=f||d;
  });
  if(!f)return;
  window.FESTA={id:f.id,nome:f.nome};
  document.documentElement.setAttribute("data-festa",f.id);
  document.write('<link rel="stylesheet" href="temas/'+f.id+'.css"><script defer src="temas/'+f.id+'.js"><\/script>');
})();
