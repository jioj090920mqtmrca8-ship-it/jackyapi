async function buscarPelicula(){

    const pelicula = document.getElementById("buscar").value;

    const resultado = document.getElementById("resultado");

    try{

        const respuesta = await fetch(
            `https://www.omdbapi.com/?t=${pelicula}&apikey=f8a1ed76`
        );

        const datos = await respuesta.json();

        if(datos.Response === "False"){

            resultado.innerHTML = `
                <p>No se encontró la película ❌</p>
            `;

            return;
        }

        resultado.innerHTML = `
        
        <div class="tarjeta">

            <img src="${datos.Poster}" alt="${datos.Title}">

            <div class="info">

                <h2>${datos.Title}</h2>

                <p><b>📅 Año:</b> ${datos.Year}</p>

                <p><b>🎭 Género:</b> ${datos.Genre}</p>

                <p><b>⭐ IMDb:</b> ${datos.imdbRating}</p>

                <p><b>🎬 Director:</b> ${datos.Director}</p>

                <p><b>📝 Descripción:</b> ${datos.Plot}</p>

                <div class="comprar">

                    <a href="https://www.amazon.com/s?k=${datos.Title}+movie"
                    target="_blank">

                    🎬 Comprar película

                    </a>

                </div>

            </div>

        </div>

        `;

    }catch(error){

        resultado.innerHTML = `
            <p>Error al conectar con la API ⚠️</p>
        `;

        console.log(error);

    }

}
