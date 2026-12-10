

// BURGER MENU/BMO MENU til mobil visning istedet for NAV bar//
const navBar = document.querySelector("#phoneNav")
const bmoKnappen = document.querySelector("#bmoMenuButton")
bmoKnappen.addEventListener("click", ()=>{
        if (navBar.classList.contains("open"))
        {navBar.classList.remove("open")}

        else{navBar.classList.add("open")}
    }

)

// BURGER MENU/BMO MENU til mobil visning istedet for NAV bar//