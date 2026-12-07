"use strict"

const ur=[
    {
        farve: "graphite black", /*objektet er kryldeparantes og alt indeni er propeties  */
        billede: "img/graphite-black-ur.png",
        baggrund: "linear-gradient(120deg,#555,#292626)"

    },
    {
        farve: "titanium grey",
        billede:"img/titanium-grey-ur.png",
        baggrund:"linear-gradient(120deg,#8A8A8A,#525252)"
    },
    {
        farve:"forrest green",
        billede:"img/forrest-green-ur.png",
        baggrund:"linear-gradient(120deg,#2D4A3A,#162B20)"
    }
];

const produktBoks=document.querySelector(".products");/*henter class="products" fra html som er boksen med de forskellige farvevalg. */
const urBillede=document.querySelector(".aktivt-ur");/*henter class="aktivt-ur", som er billedet man skal bruge */
const farveKnapper=document.querySelectorAll(".farvevalg button")/*henter de tre farveknapper og når vi skriver farverne kigger
den efter dem i den div class ligger i så når man bare skriver farverne kigger den ikke i hele dokumentet efter det 
button fordi de leder efter knapperne inde i den div som class er */

farveKnapper.forEach((knap)=>{knap.addEventListener("click",()=>{/*addEventListener lytter på om musen klikker på den const
    der hedder farveknapper */
    if(knap.classList.contains("sort-farvevalg")){urBillede.src=ur[0].billede;/*den her linje tjekker om man har klikket på "sort" 
    hvis man har det går den ind og kigger på mit array og finder billede 0(billede af det sorte ur) som er det første 
    positioneret billede */

    produktBoks.style.background=ur[0].baggrund;/*skifter baggrunden hvis det ovenover er sandt, altså hvis man klikker på "sort"*/
} 
else if(knap.classList.contains("grey-farvevalg")){
    urBillede.src=ur[1].billede; /*den her linje tjekker om man har klikket på "graa" 
    hvis man har det går den ind og kigger på mit array og finder billede 1(billede af det grå ur) som er det andet
    positioneret billede */

    produktBoks.style.background=ur[1].baggrund;/*skifter baggrunden hvis det ovenover er sandt, altså hvis man klikker på "grå"*/

}
else if(knap.classList.contains("green-farvevalg")){
    urBillede.src=ur[2].billede;/*den her linje tjekker om man har klikket på "groen" 
    hvis man har det går den ind og kigger på mit array og finder billede 2(billede af det grønne ur) som er det tredje
    positioneret billede */

    produktBoks.style.background=ur[2].baggrund;/*skifter baggrunden hvis det ovenover er sandt, altså hvis man klikker på "grøn"*/
}
/* farveKnapper.forEach((k)=>k.classList.remove("aktiv"));
knap.classList.add("aktiv"); */
});
});