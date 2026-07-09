const search = document.getElementById("search");
const posts = document.querySelectorAll(".post");

search.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    posts.forEach(post=>{

        const titulo = post.querySelector("h2").textContent.toLowerCase();

        if(titulo.includes(value)){
            post.style.display="block";
        }else{
            post.style.display="none";
        }

    });

});

document.querySelectorAll("button").forEach(botao=>{

    botao.addEventListener("click",()=>{

        alert("Em breve este artigo estará disponível!");

    });

});