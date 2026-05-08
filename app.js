async function buscarPelicula(){

    const pelicula = document.getElementById("buscar").value;

    const resultado = document.getElementById("resultado");

    try{

        const respuesta = await fetch(
            `https://www.omdbapi.com/?t=${pelicula}&apikey=f8a1ed76`
        );

        const datos = await respuesta.json();

        resultado.innerHTML = `
        
        <div class="tarjeta">

            <img src="${datos.Poster}">

            <div class="info">

                <h2>${datos.Title}</h2>

                <p><b>Año:</b> ${datos.Year}</p>

                <p><b>Género:</b> ${datos.Genre}</p>

                <p><b>Director:</b> ${datos.Director}</p>

                <p>${datos.Plot}</p>

            </div>

        </div>

        `;

    }catch(error){

        console.log(error);

    }

}