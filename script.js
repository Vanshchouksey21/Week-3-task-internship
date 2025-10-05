const saveNameAndGo = (e) =>{
    
        

        const name = document.getElementById("homeName").value.trim() ;

        if(name === ""){
            alert("Please Enter Your Name ........")
            return
        }
        localStorage.setItem("username" , name);
        alert(`Welcome ${name} to the Quiz App`)
        window.location.href = "./Subject/subject-page.html"

    }