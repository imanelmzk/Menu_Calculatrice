

// la fonction de calculer()
function calculer()
{
    let a=document.getElementById("output").value;
    let b=eval(a) 
    document.getElementById("output").value=b;
}


/*la fonction d'afficher()
pour toutes les buttons*/
function afficher(val)
{
    document.getElementById("output").value+=val;
}


//la fonction d'effacer
function effacer()
{
    document.getElementById("output").value="";
}