function mult(){
    let num1 = parseInt(document.getElementById("n1").value);
    let num2 = parseInt(document.getElementById("n2").value);
    let r = num1*num2;
    document.getElementById("res").innertHTML = `${r}`;
}
const btn = document.getElementById("meuBotao");
btn.addEventListener("click", function () {
 Swal.fire({
   title: "Envio",
   text: "",
   icon: "success",
   confirmButtonText: "OK",
 });
});
