function verificarCifras() {
  const num = Number(document.getElementById("numeroInput").value);
  const res = document.getElementById("resultado");

  if (num < 0) res.textContent = "⚠️ Solo se permiten números positivos";
  else if (num < 10) res.textContent = "Tiene 1 cifra";
  else if (num < 100) res.textContent = "Tiene 2 cifras";
  else if (num <= 999) res.textContent = "Tiene 3 cifras";
  else res.textContent = "❌ Número con más de 3 cifras";
}
