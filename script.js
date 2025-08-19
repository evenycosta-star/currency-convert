function converte(){
    let valorbrl= document.getElementById("valorbrl").value;
    let valorus= valorbrl / 5.46;
    document.getElementById("valorusd").innerHTML= "US$"+valorus.toFixed(2);


}