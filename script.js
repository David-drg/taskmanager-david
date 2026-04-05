function ordenar() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let resultado = document.getElementById("resultado");

    // Validación
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        resultado.textContent = "⚠️ Ingresa todos los números correctamente";
        return;
    }

    // Verificar iguales
    if (num1 === num2 && num2 === num3) {
        resultado.textContent = `Todos los números son iguales: ${num1}, ${num2}, ${num3}`;
        return;
    }

    let numeros = [num1, num2, num3];

    let asc = [...numeros].sort((a, b) => a - b);
    let desc = [...numeros].sort((a, b) => b - a);

    resultado.innerHTML = `
        🔽 Menor a mayor: ${asc.join(", ")} <br>
        🔼 Mayor a menor: ${desc.join(", ")}
    `;

    console.log("Ascendente:", asc);
    console.log("Descendente:", desc);
}