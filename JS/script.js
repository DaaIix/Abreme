const earthContainer =
document.querySelector(".earth-container");

/* ===================== */
/* MOVIMIENTO TIERRA */
/* ===================== */

function moveEarth(clientX, clientY){

    const x =
        (clientX - window.innerWidth / 2) / 35;

    const y =
        (clientY - window.innerHeight / 2) / 35;

    earthContainer.style.transform =
        `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;

}

/* PC */

document.addEventListener("mousemove",(e)=>{

    moveEarth(
        e.clientX,
        e.clientY
    );

});

/* iPad y móvil */

document.addEventListener("touchmove",(e)=>{

    const touch =
        e.touches[0];

    moveEarth(
        touch.clientX,
        touch.clientY
    );

});

/* ===================== */
/* MENSAJES EN ESTRELLAS */
/* ===================== */

const stars =
document.querySelectorAll(".star");

stars.forEach(star=>{

    star.addEventListener("click",()=>{

        const currentMessage =
            star.querySelector(".message");

        document
        .querySelectorAll(".message")
        .forEach(msg=>{

            if(msg !== currentMessage){

                msg.classList.remove("show");

            }

        });

        currentMessage
            .classList
            .toggle("show");

    });

});