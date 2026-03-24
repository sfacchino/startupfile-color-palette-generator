const generator = document.querySelector("#generate-btn");
const box = document.querySelectorAll(".color");
const span = document.querySelectorAll(".hex-value");
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

generator.addEventListener("click", () => {
	span.forEach((span) => {
		let hexColor = "#";
		for (let i = 0; i < 6; i++) {
			hexColor += hex[Math.floor(Math.random() * hex.length)];
		}
		span.textContent = hexColor;
	});
	box.forEach((box) => {
		let hexColor = "#";
		for (let i = 0; i < 6; i++) {
			hexColor += hex[Math.floor(Math.random() * hex.length)];
		}
		box.style.backgroundColor = hexColor;
	});
});
