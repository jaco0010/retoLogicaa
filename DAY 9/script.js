
//Cons es una palabra reservada que declara constantes 
  const form = document.getElementById("article-form"); //Busca en tu HTML un elemento que tenga id="article-form" y lo guarda en la variable form. Probablemente es tu formulario completo <form>.
  const imageUrl = document.getElementById("image-url"); //Busca el input donde escribes la URL de la imagen, que tiene id="image-url".
  const title = document.getElementById("title"); //Busca el input del título con id="title".
  const description = document.getElementById("description"); //Busca el input de la descripción con id="description".
  const date = document.getElementById("date"); //Busca el input de la fecha con id="date".
  const area = document.getElementById("area"); //Busca el input del área con id="area".

  const errImageUrl = document.getElementById("error-image-url"); //Busca el elemento donde se mostrará el mensaje de error de la URL de imagen. Tiene id="error-image-url"
  const errTitle = document.getElementById("error-title"); //lo mismo
  const errDescription = document.getElementById("error-description"); //lo mismo
  const errDate = document.getElementById("error-date"); //lo mismo
  const errArea = document.getElementById("error-area"); //lo mismo

  const createButton = document.getElementById("create-button"); //Busca el botón de crear con id="create-button".
  const resetButton = document.getElementById("reset-button"); //Busca el botón de reset con id="reset-button".

  const articlesContainer = document.querySelector("main"); //Busca la etiqueta <main> de tu HTML. Aquí es donde se van a agregar los nuevos artículos.
                                                            //querySelector busca por selector CSS, no por id. Por eso no necesita el #.
  function validateInputs() {  
    errImageUrl.textContent = "";
    errTitle.textContent = "";
    errDescription.textContent = "";
    errDate.textContent = "";
    errArea.textContent = ""; //Esta función revisa que todos los campos estén llenos. Primero limpia todos los mensajes de error. Luego revisa cada campo:
                              //Si está vacío, muestra un mensaje de error
                              //Si algo está vacío, marca valid = false
                              //Al final retorna true si todo está bien o false si falta algo

    let valid = true; //Crea una variable valid y le pone el valor true. Esta variable dirá si todo está bien o no.

    if (imageUrl.value.trim() === "") { //imageUrl.value saca lo que escribiste en el input, .trim() quita los espacios al inicio y final, === "" pregunta si está vacío
      errImageUrl.textContent = "La URL de la imagen es obligatoria."; //Si está vacío, muestra el mensaje de error y cambia valid a false
      valid = false;
    }
    if (title.value.trim() === "") {
      errTitle.textContent = "El título es obligatorio."; //lo mismo
      valid = false;
    }
    if (description.value.trim() === "") {
      errDescription.textContent = "La descripción es obligatoria."; //lo mismo
      valid = false;
    }
    if (date.value === "") {
      errDate.textContent = "La fecha es obligatoria."; //lo mismo
      valid = false;
    }
    if (area.value.trim() === "") {
      errArea.textContent = "El área es obligatoria."; //lo mismo
      valid = false;
    }

    return valid; //Retorna true si todo está bien o false si algo estaba vacío.
  }

  function createArticleElement(data) {
  console.log("Creando artículo con data:", data); //Define una función que recibe un objeto data con todos los datos del artículo. Imprime en consola esos datos.

  const article = document.createElement("article"); //Crea un elemento <article>, le pone la clase "new-article" y le da posición relativa con CSS.
  article.className = "new-article";
  article.style.position = "relative";

  const img = document.createElement("img");
  img.src = data.imageUrl; //img.src le pone la URL de la imagen
  img.alt = "Imagen del artículo"; //img.alt le pone un texto alternativo
  img.style.maxWidth = "100%"; //img.style.maxWidth hace que la imagen no sea más ancha que su contenedor

  const h2 = document.createElement("h2");
  h2.textContent = data.title; //Crea un título <h2> y le pone el texto del título que viene en data.title.

  const pDesc = document.createElement("p");
  pDesc.textContent = data.description; //Crea un párrafo <p> y le pone la descripción.

  const footer = document.createElement("footer"); //Crea un footer vacío.

  const timeEl = document.createElement("time"); //Crea un elemento <time>:
  timeEl.setAttribute("datetime", data.date); //.setAttribute() le agrega un atributo datetime con la fecha
  timeEl.textContent = data.date; //.textContent le pone la fecha como texto visible

  const spanDot = document.createElement("span");
  spanDot.textContent = " • "; //Crea un <span> con un punto • para separar elementos.

  const spanArea = document.createElement("span");
  spanArea.textContent = data.area; //Crea un <span> con el nombre del área.

  footer.append(timeEl, spanDot, spanArea); //Agrega al footer: la fecha, el punto y el área. Quedaría algo como: "2024-01-15 • Tecnología"

  console.log("Footer creado:", footer); //Imprime en consola el footer para ver cómo quedó.

  const closeBtn = document.createElement("button"); //const closeBtn = document.createElement("button"); Crea un botón HTML vacío y lo guarda en la variable closeBtn
  closeBtn.innerHTML = "×"; //Le pone el símbolo "×" (una X) como contenido del botón. Ese es el texto que verás en el botón.
  closeBtn.className = "close-article-button"; //Le asigna la clase CSS "close-article-button" al botón para que puedas darle estilos desde tu CSS.
  closeBtn.type = "button"; //Le dice al botón que es de tipo "button" (botón normal). Esto evita que se comporte como un botón de envío de formulario.
  closeBtn.addEventListener("click", function () { //Aquí le dices al botón: "cuando alguien te haga clic, ejecuta esto".                                              
    article.remove(); //  //  Lo que ejecuta es article.remove(), que elimina el artículo completo del HTML.
  });

  article.append(closeBtn, img, h2, pDesc, footer); //Agrega todos los elementos creados dentro del artículo en este orden:

  console.log("Artículo completo:", article); //Imprime en la consola el artículo completo para que puedas ver cómo quedó. Esto sirve para revisar que todo esté bien.

  return article; //devuelve el artículo completo que acabas de crear.
}


  createButton.addEventListener("click", function () { //Le dice al botón "crear": cuando alguien te haga clic, ejecuta todo lo que está dentro de esta función.
    if (!validateInputs()) { //revisa si los campos estan llenos si la validacion falla retorna false
      return;
    }

    const newArticle = createArticleElement({ //Llama a la función createArticleElement() y le pasa un objeto con todos los datos del formulario:
      imageUrl: imageUrl.value.trim(), //.value saca lo que escribiste en cada input
      title: title.value.trim(), //.trim() quita espacios al inicio y final
      description: description.value.trim(), //Todo esto se guarda en la variable newArticle
      date: date.value,
      area: area.value.trim(),
    });

    articlesContainer.appendChild(newArticle); //Agrega el artículo nuevo al contenedor principal (main) para que aparezca en la página.
    form.reset(); //Borra todo lo que escribiste en el formulario para dejarlo limpio y listo para crear otro artículo.
  });

  resetButton.addEventListener("click", function () { //Le dice al botón "reset": cuando alguien te haga clic, ejecuta esto.
    form.reset(); //Borra todo el contenido del formulario.
    errImageUrl.textContent = ""; //Borra todos los mensajes de error que puedan estar mostrándose. Le pone un texto vacío "" a cada uno.
    errTitle.textContent = "";
    errDescription.textContent = "";
    errDate.textContent = "";
    errArea.textContent = "";
  });

